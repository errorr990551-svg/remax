const { Resend } = require("resend");

// Worth another try a second later: too many mails at once, or the same mail is being sent by another request right now
const TRY_AGAIN = ["rate_limit_exceeded", "concurrent_idempotent_requests"];

const mailService = () => {
  const apiKey = process.env.RESEND_API_KEY || (globalThis.process && globalThis.process.env && globalThis.process.env.RESEND_API_KEY);
  if (!apiKey) {
    console.error("RESEND ERROR: RESEND_API_KEY is not defined in process.env!");
    throw new Error("RESEND_API_KEY environment variable is missing on server");
  }
  return new Resend(apiKey);
};

const patiently = async (call) => {
  let response = await call();
  for (let i = 0; i < 8 && TRY_AGAIN.includes(response.error?.name); i++) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    response = await call();
  }
  return response;
};

// What became of a mail: "delivered", "bounced", "suppressed", ... or the reason why the mail service does not say
exports.mailState = async (id) => {
  const { data, error } = await patiently(() => mailService().emails.get(id));
  return data?.last_event || error?.name || "unknown";
};

// idempotencyKey: the mail service sends one mail per key within 24 hours, however often it is asked
exports.sendMail = async ({ to, cc, bcc, replyTo, subject, html, attachments = [], idempotencyKey }) => {
  try {
    const resend = mailService();
    const response = await patiently(() => resend.emails.send({
      from: "Remax Forge website <no-reply@inquiry.errorr.in>",
      to: Array.isArray(to) ? to : [to],
      cc: cc
        ? Array.isArray(cc)
          ? cc
          : [cc]
        : undefined,
      bcc: bcc && bcc.length ? bcc : undefined,
      replyTo,
      subject,
      html,
      attachments: attachments.map((file) => ({
        filename: file.filename,
        content: file.content,
      })),
    }, { idempotencyKey }));

    console.log("Resend full response:", JSON.stringify(response));

    if (response.error) {
      console.error("Resend API Error:", response.error);
      throw new Error(response.error.message || "Failed to send email via Resend");
    }

    return response.data;
  } catch (error) {
    console.error("RESEND EXCEPTION:", error);
    throw error;
  }
};
