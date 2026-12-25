import api from './api.js';

// Everything between the quote form and the server. A lost enquiry is the worst outcome here: a weak network or a
// blocked address gets a second try, and a file that does not get through never takes the enquiry down with it.

// The server accepts digits, spaces, brackets, plus and minus. "98765 43210 / 022 2345 678" must not lose a lead.
export const cleanPhone = (v) => v.replace(/[^\d+()\s-]/g, ' ').replace(/\s+/g, ' ').trim();

export const phoneOk = (v) => v.replace(/\D/g, '').length >= 7;

export const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(v.trim());

const DOMAINS = {
  'gmail.com': ['gmial.com', 'gmal.com', 'gmil.com', 'gmai.com', 'gamil.com', 'gnail.com', 'gmaill.com', 'gmail.co', 'gmail.cm', 'gmail.om', 'gmail.in'],
  'yahoo.com': ['yaho.com', 'yahooo.com', 'yhoo.com', 'yahoo.cm'],
  'hotmail.com': ['hotmial.com', 'hotmal.com', 'hotmai.com', 'hotmail.co'],
  'outlook.com': ['outlok.com', 'outloo.com', 'outlook.co'],
  'rediffmail.com': ['redifmail.com', 'rediffmial.com', 'rediffmal.com', 'rediffmail.co'],
};

// The quote goes out by email, so a typing slip in the address loses the buyer. Returns the likely address, or ''.
export const suggestEmail = (v) => {
  const [, user, typed] = v.trim().match(/^([^\s@]+)@([^\s@]+)$/) || [];
  if (!user) return '';
  const domain = typed.toLowerCase().replace(/\.(con|cpm|comm|vom|xom)$/, '.com');
  const right = Object.keys(DOMAINS).find((d) => DOMAINS[d].includes(domain)) || domain;
  return right === typed.toLowerCase() ? '' : `${user}@${right}`;
};

const MAX_FILE_MB = 3;
export const FILE_TYPES = ['pdf', 'xls', 'xlsx', 'csv', 'doc', 'docx', 'txt', 'jpg', 'jpeg', 'png', 'webp', 'dwg', 'dxf', 'stp', 'step'];

const readBase64 = (blob) => new Promise((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(String(r.result).split(',')[1] || '');
  r.onerror = () => reject(new Error('This file could not be read. Please choose it again, or send the form without it.'));
  r.readAsDataURL(blob);
});

// Phone photos are often 5 MB or more: 2,000 pixels on the long side is plenty to read a list or a drawing
const shrinkPhoto = async (file) => {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  const paper = canvas.getContext('2d');
  // A JPEG has no transparency: without this, a drawing saved as a transparent PNG would turn black
  paper.fillStyle = '#fff';
  paper.fillRect(0, 0, canvas.width, canvas.height);
  paper.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('photo'))), 'image/jpeg', 0.8));
};

// Returns { filename, content } for the server, or throws an Error whose message can be shown to the visitor
export const prepareFile = async (file) => {
  let blob = file;
  let filename = file.name;
  if (/^image\//.test(file.type) && (file.size > 700 * 1024 || !/\.(jpe?g|png|webp)$/i.test(filename))) {
    try {
      blob = await shrinkPhoto(file);
      filename = `${filename.replace(/\.[^.]+$/, '')}.jpg`;
    } catch {
      blob = file; // the browser cannot open this photo: the checks below decide
    }
  }
  if (!FILE_TYPES.includes(filename.split('.').pop().toLowerCase())) throw new Error('This type of file does not work here. Please attach an Excel, PDF, Word, DWG, JPG or PNG file.');
  if (!blob.size) throw new Error('This file is empty. Please choose another one.');
  if (blob.size > MAX_FILE_MB * 1024 * 1024) {
    throw new Error(`This file is larger than ${MAX_FILE_MB} MB. Send the form without it: our email address then appears, and you can send the file there.`);
  }
  return { filename, content: await readBase64(blob) };
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Resolves to how the enquiry got through: 'direct' or 'relay'
const post = async (payload) => {
  try {
    await api.post('/contact', payload);
    return 'direct';
  } catch (err) {
    // 4xx means the server read the form and said no: sending the same again does not help
    if (err.response && err.response.status < 500) throw err;
    await wait(1000);
    if (err.response) {
      await api.post('/contact', payload);
      return 'direct';
    }
    // No answer at all: the address may be blocked on this network, so go through our own domain
    await api.relayContact(payload, { timeout: 40000 });
    return 'relay';
  }
};

// Resolves to { route, fileArrived }; fileArrived is null when there was no file
export const sendEnquiry = async (payload, file) => {
  if (file) {
    try {
      const res = await api.post('/contact', { ...payload, attachment: file }, { timeout: 60000 });
      return { route: 'direct', fileArrived: res.data?.attachment === true };
    } catch (err) {
      if (err.response?.status === 400) throw err;
    }
    const note = `(The buyer attached "${file.filename}", but the file did not get through. Please ask for it.)`;
    return { route: await post({ ...payload, message: `${payload.message}\n\n${note}` }), fileArrived: false };
  }
  return { route: await post(payload), fileArrived: null };
};
