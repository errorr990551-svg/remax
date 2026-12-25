const { Resend } = require("resend");

// Worth another try a second later: too many mails at once, or the same mail is being sent by another request right now
const TRY_AGAIN = ["rate_limit_exceeded", "concurrent_idempotent_requests"];

// idempotencyKey: the mail service sends one mail per key within 24 hours, however often it is asked
exports.sendMail = async ({ to, cc, replyTo, subject, html, attachments = [], idempotencyKey }) => {
  try {
    const apiKey = process.env.RESEND_API_KEY || (globalThis.process && globalThis.process.env && globalThis.process.env.RESEND_API_KEY);
    if (!apiKey) {
      console.error("RESEND ERROR: RESEND_API_KEY is not defined in process.env!");
      throw new Error("RESEND_API_KEY environment variable is missing on server");
    }

    const resend = new Resend(apiKey);
    const send = () => resend.emails.send({
      from: "REMAX <no-reply@inquiry.errorr.in>",
      to: Array.isArray(to) ? to : [to],
      cc: cc
        ? Array.isArray(cc)
          ? cc
          : [cc]
        : undefined,
      replyTo,
      subject,
      html,
      attachments: attachments.map((file) => ({
        filename: file.filename,
        content: file.content,
      })),
    }, { idempotencyKey });

    let response = await send();
    for (let i = 0; i < 8 && TRY_AGAIN.includes(response.error?.name); i++) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      response = await send();
    }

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
