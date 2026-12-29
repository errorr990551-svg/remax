import { unlockContactDetails } from '../data/contactDetails.js';

// Two ways to the form's server (POST /contact). Our own domain comes first: the visitor's network has just loaded the
// page from it, and public/enquiry.php passes the enquiry on. The direct address is the spare way: some offices and
// phone networks do not let workers.dev through, often without any error, so a request there just hangs.
const WAYS = {
  own: '/enquiry.php',
  direct: `${import.meta.env.VITE_API_URL || 'https://remax.errorr990551.workers.dev/api'}/contact`,
};
const PATIENCE = 5000; // ms without an answer: the spare way gets the enquiry as well
const LIMIT = 25000; // ms until the visitor is told that it did not work

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// One request on one way, stopped after `stall` ms without any progress. Rejects with err.status (0: no answer) and
// err.data. XMLHttpRequest, because fetch() cannot tell how much of a file has gone out.
const request = (way, body, stall, onProgress) => {
  const xhr = new XMLHttpRequest();
  const answer = new Promise((resolve, reject) => {
    let timer;
    const alive = () => {
      clearTimeout(timer);
      timer = setTimeout(() => xhr.abort(), stall);
    };
    xhr.upload.onprogress = (e) => {
      alive();
      if (e.lengthComputable) onProgress?.(e.loaded / e.total);
    };
    // Comes after every ending: an answer, an error or a stop
    xhr.onloadend = () => {
      clearTimeout(timer);
      let data = null;
      try {
        data = JSON.parse(xhr.responseText);
      } catch {
        // not an answer from our server
      }
      // A 200 alone proves nothing: the login page of a hotel network answers with 200 too
      if (xhr.status !== 200 || !data?.success) {
        reject(Object.assign(new Error('Not sent'), { status: xhr.status, data }));
        return;
      }
      // Any successful quote / contact form submission unlocks the gated contact details
      unlockContactDetails();
      resolve({ way, data });
    };
    xhr.open('POST', WAYS[way]);
    xhr.setRequestHeader('Content-Type', 'application/json');
    alive();
    xhr.send(body);
  });
  return { answer, stop: () => xhr.abort() };
};

// Sends the enquiry: small, so it is normally there within a second or two. If our own domain fails or stays silent,
// the direct address gets it too and the first success counts. When both fail quickly, there is a second round, with
// `second` as the content. The server sends one mail per enquiry_id, so a second copy never becomes a second mail.
// Resolves to { way, data }; rejects with an Error (err.refusal: the server's reason, to show to the visitor).
export const postContact = async (payload, second = payload) => {
  const began = Date.now();
  const requests = [];
  let body;
  const start = (way) => {
    const sending = request(way, body, LIMIT);
    requests.push(sending);
    return sending.answer;
  };
  const round = (content) => {
    body = JSON.stringify(content);
    const own = start('own');
    const spare = Promise.race([own, wait(PATIENCE)]).catch(() => null).then((sent) => sent || start('direct'));
    return Promise.any([own, spare]);
  };
  const twoRounds = async () => {
    try {
      return await round(payload);
    } catch ({ errors }) {
      const refusal = errors.find((e) => e.status === 400 && e.data?.message)?.data.message;
      const status = Math.max(...errors.map((e) => e.status));
      if (refusal || Date.now() - began > LIMIT / 2) throw Object.assign(new Error('Not sent'), { refusal, status });
      await wait(2000);
      return round(second).catch(() => { throw Object.assign(new Error('Not sent'), { status }); });
    }
  };
  // Someone who closes the page or changes to another app while it says "Sending" has sent the enquiry too: the
  // browser delivers this copy in the background.
  const leaving = () => {
    if (document.visibilityState !== 'hidden') return;
    try {
      navigator.sendBeacon(WAYS.own, new Blob([body], { type: 'application/json' }));
    } catch {
      // very old browser: the requests above are all there is
    }
  };
  document.addEventListener('visibilitychange', leaving);
  try {
    return await Promise.race([twoRounds(), wait(LIMIT).then(() => { throw Object.assign(new Error('No answer'), { status: 0 }); })]);
  } finally {
    document.removeEventListener('visibilitychange', leaving);
    requests.forEach(({ stop }) => stop());
  }
};

// Sends a file after its enquiry, however long the network needs, as long as it keeps moving. It starts on the way that
// has just worked for the enquiry. Resolves to { arrived, reason }: reason is the server's word on a file it did not
// take (wrong type, too large), to show to the visitor, or ''.
export const postFile = async (payload, worked, onProgress) => {
  const body = JSON.stringify(payload);
  let reason = '';
  for (const way of [worked, worked === 'own' ? 'direct' : 'own', worked]) {
    try {
      const { data } = await request(way, body, 30000, onProgress).answer;
      return { arrived: data.attachment === true, reason: data.file_message || '' };
    } catch ({ status, data }) {
      if (status === 400 || status === 413) reason ||= data?.message || '';
      // Refused for what it is: the other way checks the file the same way, so it is not sent again for nothing
      if (status === 400 && data?.message) break;
    }
    await wait(1000);
  }
  return { arrived: false, reason };
};
