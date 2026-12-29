const { Buffer } = require("buffer");
const { createHash } = require("crypto");
const { sendMail } = require("../services/emailService");

// Whatever a visitor typed is shown in the mail as text, never as HTML
const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const firstText = (...values) => String(values.find(Boolean) || "").trim();

const EMAIL = /^[\w.%+-]+@[a-z\d-]+(\.[a-z\d-]+)+$/i;

// The one file a buyer can attach to the quote form: { filename, content (base64), type }. A PDF, an Excel file (.xlsx)
// or a JPG of up to 10 MB whose first bytes match its name. The website's own way (frontend/public/enquiry.php) checks
// the same before it passes the enquiry on. Returns { file } when it is fine, { refused: the reason } when not, {} for none.
const KINDS = {
  pdf: ["%PDF-", ["application/pdf", "application/x-pdf"]],
  xlsx: ["PK\x03\x04", ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "application/zip", "application/x-zip-compressed", "application/octet-stream"]],
  jpg: ["\xFF\xD8\xFF", ["image/jpeg", "image/pjpeg"]],
};
const MAX_FILE = 10 * 1024 * 1024;
const readAttachment = (file) => {
  if (!file) return {};
  const filename = typeof file.filename === "string" ? file.filename.replace(/[^\p{L}\p{N}.()_ -]/gu, "_").slice(-100) : "";
  const ext = (filename.match(/\.(pdf|xlsx|jpe?g)$/i)?.[1] || "").toLowerCase().replace("jpeg", "jpg");
  const kind = KINDS[ext];
  if (!kind) return { refused: "Only PDF, Excel (.xlsx) and JPG files can be sent here." };
  const content = typeof file.content === "string" ? file.content : "";
  if (!content || content.length % 4 || !/^[A-Za-z0-9+/]+={0,2}$/.test(content)) return { refused: "The file arrived empty or damaged." };
  const bytes = Buffer.from(content, "base64");
  if (bytes.length > MAX_FILE) return { refused: "The file is larger than 10 MB." };
  const said = file.type || "";
  const real = bytes.subarray(0, kind[0].length).equals(Buffer.from(kind[0], "latin1"))
    && (ext !== "xlsx" || (bytes.includes("[Content_Types].xml") && bytes.includes("xl/")))
    && (!said || kind[1].includes(said));
  return real
    ? { file: { filename, content } }
    : { refused: "The content of the file does not match its name. Only real PDF, Excel (.xlsx) and JPG files can be sent here." };
};

// How the mail's subject starts. Quote requests keep "New RFQ" / "New Website Inquiry". "file" is the photo or drawing
// that follows an enquiry in a second mail.
const REQUESTS = new Map([["callback", "Callback request"], ["contact", "Contact request"], ["brochure", "Brochure download"], ["file", "File for RFQ"]]);

// The form sends the same enquiry on a second way when the first one stays silent (frontend services/api.js). The mail
// service sends one mail per key. The key covers the text too: an enquiry that was changed is always sent.
const mailKey = (id, mail, file) =>
  typeof id === "string" && id
    ? createHash("sha256").update(JSON.stringify([id, mail.subject, mail.html, file && file.filename, file && file.content.length])).digest("hex")
    : undefined;

exports.submitContactForm = async (req, res) => {
  try {
    const {
      name,
      fullName,
      email,
      emailAddress,
      phone,
      phoneNumber,
      mobile,
      location,
      city,
      company,
      companyName,
      product_name,
      product,
      material,
      standard,
      industry,
      quantity,
      requirements,
      page_url,
      request_type,
      attachment,
      attachment_refused,
      stored_file,
      enquiry_id,
      website_hp,
    } = req.body || {};

    // 1. Anti-spam honeypot detection (Fixes M1)
    if (website_hp) {
      return res.status(200).json({
        success: true,
        message: "Your inquiry has been received. Our sales engineers will contact you shortly."
      });
    }

    const contactName = firstText(name, fullName);
    const contactEmail = firstText(email, emailAddress);
    const contactPhone = firstText(phone, phoneNumber, mobile);
    const contactCompany = firstText(company, companyName);
    const contactLocation = firstText(location, city);
    const resolvedProduct = firstText(product_name, product);

    // Require name and at least email or phone so we can follow up
    if (!contactName || (!contactEmail && !contactPhone)) {
      return res.status(400).json({ 
        success: false, 
        message: "Please fill in your name and contact details (email or phone)" 
      });
    }

    // Two numbers, an extension or a word beside the number are fine: only the digits count
    if (contactPhone && contactPhone.replace(/\D/g, "").length < 7) {
      return res.status(400).json({ 
        success: false, 
        message: "Please enter a valid contact phone number (at least 7 digits)" 
      });
    }

    // A file that follows its enquiry (request_type "file") and is refused: no mail, the form tells the visitor why
    const { file, refused } = readAttachment(attachment);
    if (refused && request_type === "file") {
      return res.status(400).json({ success: false, message: refused });
    }
    // A file sent with the enquiry and refused here or by enquiry.php: the enquiry still goes out, without the file
    const fileRefused = refused || (typeof attachment_refused === "string" ? attachment_refused.slice(0, 300) : "");
    // The copy that enquiry.php keeps under a random name, beside the website folder
    const storedFile = typeof stored_file === "string" && /^[\w.-]{1,80}$/.test(stored_file) ? `rfq_uploads/${stored_file} on the web hosting, next to public_html` : "";

    // Build human-readable message combining all provided context
    let msgBody = firstText(req.body.message);
    const extraDetails = [];
    if (requirements) extraDetails.push(`Requirements: ${requirements}`);
    if (quantity) extraDetails.push(`Quantity: ${quantity}`);
    if (resolvedProduct) extraDetails.push(`Product: ${resolvedProduct}`);
    if (material) extraDetails.push(`Material: ${material}`);
    if (standard) extraDetails.push(`Standard: ${standard}`);
    if (industry) extraDetails.push(`Industry: ${industry}`);
    if (page_url) extraDetails.push(`Source Page: ${page_url}`);

    if (extraDetails.length > 0) {
      msgBody = msgBody ? `${msgBody}\n\nAdditional Details:\n${extraDetails.join("\n")}` : extraDetails.join("\n");
    }

    if (!msgBody) {
      msgBody = "Official Quote / Inquiry Request";
    }

    const request = REQUESTS.get(request_type);
    const emailSubject = resolvedProduct 
      ? `${request || "New RFQ"}: ${resolvedProduct} - ${contactName}` 
      : `${request || "New Website Inquiry"} from ${contactName}`;

    const row = (label, value) =>
      value
        ? `<tr><td style="padding: 8px 0; font-weight: bold; width: 140px; color: #475569;">${label}:</td><td style="padding: 8px 0; color: #0f172a;">${escapeHtml(value)}</td></tr>`
        : "";
    const link = (label, href, value) =>
      `<tr><td style="padding: 8px 0; font-weight: bold; width: 140px; color: #475569;">${label}:</td><td style="padding: 8px 0;"><a href="${escapeHtml(href)}" style="color: #D71920;">${escapeHtml(value)}</a></td></tr>`;
    const pageUrl = /^https?:\/\//.test(page_url) ? page_url : "";

    const mail = {
      to: ["akshat99055@gmail.com"],
      cc: ["errorr990551@gmail.com", ], 
      
      subject: emailSubject.replace(/\s+/g, " ").slice(0, 200),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
          <div style="background-color: #0F172A; padding: 20px; color: #ffffff; text-align: center;">
            <h2 style="margin: 0; color: #ffffff;">Remax Forge & Fittings</h2>
            <p style="margin: 5px 0 0; color: #94a3b8; font-size: 14px;">New Website Enquiry / Quote Request</p>
          </div>
          <div style="padding: 24px;">
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
              ${row("Name", contactName)}
              ${contactEmail ? link("Email", `mailto:${contactEmail}`, contactEmail) : row("Email", "Not Provided")}
              ${row("Phone", contactPhone || "Not Provided")}
              ${row("Company", contactCompany)}
              ${row("Location", contactLocation)}
              ${row("Product", resolvedProduct)}
              ${row("Material", material)}
              ${row("Standard", standard)}
              ${pageUrl ? link("Page", pageUrl, pageUrl) : ""}
              ${row("Attached file", file && file.filename)}
              ${row("Stored copy", storedFile)}
              ${row("File refused", fileRefused)}
            </table>
            <div style="background-color: #f8fafc; border-left: 4px solid #D71920; padding: 16px; border-radius: 4px;">
              <h4 style="margin: 0 0 8px; color: #0f172a; font-size: 14px;">Requirement / Message:</h4>
              <p style="margin: 0; white-space: pre-wrap; font-size: 14px; color: #334155;">${escapeHtml(msgBody)}</p>
            </div>
          </div>
          <div style="background-color: #f1f5f9; padding: 12px 24px; text-align: center; font-size: 12px; color: #64748b;">
            This email was sent automatically from the inquiry form on remaxforge.com
          </div>
        </div>
      `,
    };

    // "Reply" in the mail program answers the buyer. If the mail service refuses the reply address, the file or the
    // key, the enquiry still goes out without them.
    let attached = Boolean(file);
    try {
      await sendMail({
        ...mail,
        replyTo: EMAIL.test(contactEmail) ? contactEmail : undefined,
        attachments: file ? [file] : [],
        idempotencyKey: mailKey(enquiry_id, mail, file),
      });
    } catch {
      attached = false;
      await sendMail(mail);
    }

    // Respond immediately to the user. attachment tells the form whether the file is in the mail.
    return res.status(200).json({ 
      success: true, 
      attachment: attached,
      file_message: fileRefused || undefined,
      message: "Quote request received! Our team will get back to you within 30 minutes." 
    });

  } catch (err) {
    console.error("Contact form processing error:", err);
    return res.status(500).json({ 
      success: false, 
      message: err.message || "Something went wrong. Please try again later." 
    });
  }
};
