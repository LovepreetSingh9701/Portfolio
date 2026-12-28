/**
 * utils/sendEmail.js
 * Sends transactional email via Brevo's (formerly Sendinblue) HTTP API.
 * Used for: the "forgot access code" reset link, and (optionally) an
 * admin notification when someone submits the portfolio contact form.
 *
 * Requires BREVO_API_KEY in .env, and a sender email/domain that's been
 * verified in your Brevo account (Settings -> Senders & IP).
 */
const axios = require("axios");

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";

async function sendEmail({ to, subject, html }) {
  if (!process.env.BREVO_API_KEY) {
    console.warn(
      "[sendEmail] BREVO_API_KEY is not set — email not sent. Would have sent:",
      { to, subject }
    );
    return { skipped: true };
  }

  const payload = {
    sender: {
      name: process.env.BREVO_SENDER_NAME || "Portfolio Admin",
      email: process.env.BREVO_SENDER_EMAIL || process.env.ADMIN_EMAIL || "lovepreetsingh9701@gmail.com"
    },
    to: [{ email: to }],
    subject,
    htmlContent: html
  };

  const response = await axios.post(BREVO_ENDPOINT, payload, {
    headers: {
      "api-key": process.env.BREVO_API_KEY,
      "Content-Type": "application/json",
      Accept: "application/json"
    }
  });

  return response.data;
}

module.exports = sendEmail;