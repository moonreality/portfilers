const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const Message = require('../models/Message');

// ── Email transporter ───────────────────────────────────
const createTransporter = () =>
  nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

// ── POST send message ───────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { title, preview, content, name, email } = req.body;

    // Validation
    const missing = [];
    if (!title?.trim()) missing.push('title');
    if (!preview?.trim()) missing.push('preview');
    if (!content?.trim()) missing.push('content');

    if (missing.length) {
      return res.status(400).json({
        success: false,
        error: `Missing required fields: ${missing.join(', ')}`
      });
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, error: 'Invalid email format' });
    }

    // Save to database
    const message = new Message({
      title: title.trim(),
      preview: preview.trim(),
      content: content.trim(),
      name: name?.trim() || 'Anonymous',
      email: email?.trim() || ''
    });
    await message.save();

    // Send email (non-blocking failure)
    const emailSent = await sendEmail({ title, preview, content, name, email }).catch(
      (err) => { console.error('📧 Email failed:', err.message); return false; }
    );

    res.status(201).json({
      success: true,
      message: 'Message sent successfully!',
      emailSent: emailSent !== false
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// ── GET all messages (admin) ────────────────────────────
router.get('/', async (req, res) => {
  try {
    const password = req.query.password;

    if (!password || password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    const messages = await Message.find().sort({ createdAt: -1 });
    res.json({ success: true, data: messages, count: messages.length });
  } catch (err) {
    res.status(500).json({ success: false, error: 'err.message' });
  }
});

// ── Helper: send email ──────────────────────────────────
async function sendEmail({ title, preview, content, name, email }) {
  const transporter = createTransporter();

  const senderLabel = name?.trim()
    ? `${name.trim()}${email?.trim() ? ` &lt;${email.trim()}&gt;` : ''}`
    : 'Anonymous Visitor';

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<style>
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:'Segoe UI',Arial,sans-serif;background:#f0f0f8;padding:30px 15px}
  .wrap{max-width:600px;margin:0 auto}
  .card{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,.12)}
  .header{background:linear-gradient(135deg,#060610 0%,#1a1a2e 100%);padding:36px 30px;text-align:center}
  .header .badge{display:inline-block;background:rgba(0,255,163,.12);border:1px solid rgba(0,255,163,.4);
    color:#00ffa3;font-size:12px;font-weight:600;letter-spacing:1.5px;padding:5px 14px;border-radius:20px;margin-bottom:14px}
  .header h1{color:#fff;font-size:22px;font-weight:700;margin-bottom:6px}
  .header p{color:#8b8896;font-size:14px}
  .body{padding:30px}
  .field{margin-bottom:22px}
  .label{font-size:11px;font-weight:700;color:#7a7590;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:7px}
  .value{background:#f7f7fc;border-left:3px solid #00ffa3;border-radius:0 8px 8px 0;padding:14px 16px;
    font-size:15px;color:#1a1a2e;line-height:1.65}
  .value.large{font-size:14px;white-space:pre-wrap;word-break:break-word}
  .footer{background:#f7f7fc;border-top:1px solid #e8e4f0;padding:18px 30px;
    text-align:center;font-size:12px;color:#9b97a8}
  .footer strong{color:#7c3aed}
</style>
</head>
<body>
<div class="wrap">
  <div class="card">
    <div class="header">
      <div class="badge">📬 NEW MESSAGE</div>
      <h1>Portfolio Contact</h1>
      <p>Someone reached out through your portfolio</p>
    </div>
    <div class="body">
      <div class="field">
        <div class="label">From</div>
        <div class="value">${senderLabel}</div>
      </div>
      <div class="field">
        <div class="label">Subject / Title</div>
        <div class="value"><strong>${title}</strong></div>
      </div>
      <div class="field">
        <div class="label">Preview</div>
        <div class="value">${preview}</div>
      </div>
      <div class="field">
        <div class="label">Full Message</div>
        <div class="value large">${content.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br/>')}</div>
      </div>
    </div>
    <div class="footer">
      Received on <strong>${new Date().toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'short' })}</strong>
      via <strong>Portfolio Contact Form</strong>
    </div>
  </div>
</div>
</body>
</html>
  `.trim();

  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.RECEIVER_EMAIL || 'detmoon.123@gmail.com',
    subject: `📬 Portfolio: ${title}`,
    html
  });

  return true;
}

module.exports = router;
