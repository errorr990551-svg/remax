// The quote form's file checks in POST /contact (npm test). The mail service is replaced, so nothing is sent.
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");

const sent = [];
require.cache[path.resolve(__dirname, "../services/emailService.js")] = { exports: { sendMail: async (mail) => sent.push(mail) } };
const { submitContactForm } = require("../controllers/contactController");

const post = async (body) => {
  sent.length = 0;
  const res = { status(code) { this.code = code; return this; }, json(data) { this.data = data; return this; } };
  await submitContactForm({ body }, res);
  return res;
};
const lead = { name: "Test Buyer", phone: "9999999999", email: "buyer@example.com", message: "test", enquiry_id: "t1" };
const b64 = (bytes) => Buffer.from(bytes, "latin1").toString("base64");
const PDF = b64("%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF\n");
const XLSX = b64("PK\x03\x04\x14\x00[Content_Types].xml ... xl/workbook.xml ...");
const JPG = b64("\xFF\xD8\xFF\xE0\x00\x10JFIF\x00");
const EXE = b64("MZ\x90\x00\x03\x00\x00\x00");
const file = (filename, content, type) => ({ ...lead, request_type: "file", attachment: { filename, content, type } });

test("real PDF, XLSX and JPG files go out with the mail", async () => {
  for (const [name, content, type] of [["drawing.pdf", PDF, "application/pdf"], ["BOQ.xlsx", XLSX, ""], ["photo.JPEG", JPG, "image/jpeg"]]) {
    const res = await post(file(name, content, type));
    assert.equal(res.code, 200, name);
    assert.equal(res.data.attachment, true, name);
    assert.equal(sent[0].attachments[0].filename, name);
  }
});

test("other files are refused with a reason and no mail", async () => {
  const cases = [
    ["setup.exe", EXE, "", /Only PDF/],
    ["shell.php", b64("<?php echo 1;"), "", /Only PDF/],
    ["drawing.pdf", EXE, "application/pdf", /does not match/], // renamed
    ["photo.jpg", b64("\x89PNG\r\n\x1a\n"), "image/jpeg", /does not match/],
    ["list.xlsx", b64("PK\x03\x04 readme.txt"), "", /does not match/], // a zip, not a spreadsheet
    ["drawing.pdf", PDF, "text/html", /does not match/], // wrong MIME
    ["drawing.pdf", "%%%", "", /empty or damaged/],
    ["big.pdf", Buffer.concat([Buffer.from("%PDF-"), Buffer.alloc(10 * 1024 * 1024)]).toString("base64"), "", /larger than 10 MB/],
  ];
  for (const [name, content, type, reason] of cases) {
    const res = await post(file(name, content, type));
    assert.equal(res.code, 400, name);
    assert.match(res.data.message, reason, name);
    assert.equal(sent.length, 0, name);
  }
});

test("a refused file sent with the enquiry: the enquiry still goes out, without it", async () => {
  const res = await post({ ...lead, attachment: { filename: "drawing.pdf", content: EXE } });
  assert.equal(res.code, 200);
  assert.equal(res.data.attachment, false);
  assert.match(res.data.file_message, /does not match/);
  assert.deepEqual(sent[0].attachments, []);
  assert.match(sent[0].html, /File refused/);
});

test("the mail names the copy enquiry.php kept, and only a plain file name", async () => {
  await post({ ...lead, stored_file: "20261229-120000-0123456789abcdef01234567.pdf" });
  assert.match(sent[0].html, /Stored copy.*rfq_uploads\/20261229-120000-0123456789abcdef01234567\.pdf/s);
  await post({ ...lead, stored_file: "<script>x</script>" });
  assert.doesNotMatch(sent[0].html, /Stored copy|<script>/);
});

test("the honeypot still answers without a mail", async () => {
  const res = await post({ ...file("setup.exe", EXE), website_hp: "x" });
  assert.equal(res.code, 200);
  assert.equal(sent.length, 0);
});
