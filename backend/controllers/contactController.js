const asyncHandler = require("../utils/asyncHandler");
const Message = require("../models/Message");
const AdminConfig = require("../models/AdminConfig");
const sendEmail = require("../utils/sendEmail");

exports.submit = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ message: "Name, email and message are required." });
  }

  const doc = await Message.create({ name, email, subject, message });

  // Best-effort notification — a failed email shouldn't fail the submission.
  try {
    const config = await AdminConfig.findOne();
    if (config) {
      await sendEmail({
        to: config.email,
        subject: `New portfolio message: ${subject || "No subject"}`,
        html: `<p><b>${name}</b> (${email}) sent a message via the portfolio contact form:</p><p>${message}</p>`
      });
    }
  } catch (err) {
    console.error("Contact notification email failed:", err.message);
  }

  res.status(201).json({ message: "Message received. Thanks for reaching out!", id: doc.id });
});

exports.list = asyncHandler(async (req, res) => {
  const docs = await Message.find().sort({ createdAt: -1 });
  res.json(docs);
});