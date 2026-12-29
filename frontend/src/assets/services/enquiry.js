import { postContact, postFile } from './api.js';

// Everything between the quote form and the server. A lost enquiry is the worst outcome here: a weak network or a
// blocked address gets a second try (api.js), and a file never holds up the enquiry or takes it down with it.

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

// The server takes these and nothing else, and checks their content too (enquiry.php, the Worker's contactController).
// Photos in other formats are turned into JPG below.
const MAX_FILE_MB = 10;
export const FILE_TYPES = ['pdf', 'xlsx', 'jpg', 'jpeg'];
// What a browser may call a file of each type. '' (it does not know) passes: the server reads the first bytes.
const XLSX = ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/octet-stream', 'application/zip', 'application/x-zip-compressed'];
const MIME = { pdf: ['application/pdf', 'application/x-pdf'], xlsx: XLSX, jpg: ['image/jpeg', 'image/pjpeg'], jpeg: ['image/jpeg', 'image/pjpeg'] };

const UNREADABLE = 'This file could not be read. Please choose it again, or send the form without it.';
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const readBase64 = (blob) => new Promise((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(String(r.result).split(',')[1] || '');
  r.onerror = () => reject(new Error(UNREADABLE));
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

const prepare = async (file) => {
  let blob = file;
  let filename = file.name;
  if (/^image\//.test(file.type) && (file.size > 700 * 1024 || !/\.jpe?g$/i.test(filename))) {
    try {
      blob = await shrinkPhoto(file);
      filename = `${filename.replace(/\.[^.]+$/, '')}.jpg`;
    } catch {
      blob = file; // the browser cannot open this photo: the checks below decide
    }
  }
  const type = filename.split('.').pop().toLowerCase();
  if (!FILE_TYPES.includes(type) || (blob.type && !MIME[type].includes(blob.type))) throw new Error('This type of file does not work here. Please attach a PDF, an Excel file (.xlsx) or a JPG photo.');
  if (!blob.size) throw new Error('This file is empty. Please choose another one.');
  if (blob.size > MAX_FILE_MB * 1024 * 1024) {
    throw new Error(`This file is larger than ${MAX_FILE_MB} MB. Send the form without it: our email address then appears, and you can send the file there.`);
  }
  return { filename, content: await readBase64(blob), type: blob.type };
};

// Resolves to { filename, content, type } for the server, or rejects with an Error whose message can be shown to the visitor.
// A phone that cannot cope with its own photo must not hold up the form for ever.
export const prepareFile = (file) => Promise.race([prepare(file), wait(15000).then(() => { throw new Error(UNREADABLE); })]);

// A short list (up to 45 kB) goes in the same mail as the enquiry. Photos and drawings follow in a mail of their own:
// on a phone network they take their time, and the enquiry itself must be through in a second or two.
const SHORT = 60000; // base64 characters. sendBeacon in api.js takes 64 kB at most

// Stays the same while a visitor presses the button again after a failure, so the server can tell a second try from a
// second enquiry
let enquiryId = '';

// file: { filename, content }, content '' when it could not be read. Resolves as soon as the enquiry itself is through:
//   route  'own' or 'direct', see api.js
//   file   '' (none), 'arrived', 'lost' or 'sending'
//   reason why the server did not take the file ('' when it did or does not say), for the visitor
//   rest   only for 'sending': resolves to { file: 'arrived' or 'lost', reason }. onProgress gets the part that is through (0 to 1).
export const sendEnquiry = async (payload, file, onProgress) => {
  enquiryId ||= `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  const enquiry = { ...payload, enquiry_id: enquiryId };
  const withNote = (note) => ({ ...enquiry, message: `${enquiry.message}\n\n(The buyer attached "${file.filename}"${note})` });
  const plain = file ? withNote(', but the file did not get through. Please ask for it.') : enquiry;
  const long = file?.content.length > SHORT;

  const { way, data } = long
    ? await postContact(withNote('. It comes in a second mail. If that mail does not come, please ask for the file.'))
    : await postContact(file?.content ? { ...enquiry, attachment: file } : plain, plain);
  enquiryId = '';

  if (!file) return { route: way, file: '' };
  if (!long) return { route: way, file: data.attachment === true ? 'arrived' : 'lost', reason: data.file_message || '' };
  const { name, company, phone, email, product_name, page_url } = payload;
  const rest = postFile({
    name, company, phone, email, product_name, page_url,
    request_type: 'file',
    enquiry_id: `${enquiry.enquiry_id}-file`,
    message: `This is the file "${file.filename}" for the enquiry from ${name} that came a moment ago. If nothing is attached here, please ask the buyer for the file.`,
    attachment: file,
  }, way, onProgress).then(({ arrived, reason }) => ({ file: arrived ? 'arrived' : 'lost', reason }));
  return { route: way, file: 'sending', rest };
};
