const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.example.com',
  port: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || ''
  }
});

exports.sendInvoice = async ({ to, subject, text, attachments }) => {
  return transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.ADMIN_EMAIL || 'no-reply@example.com',
    to, subject, text, attachments
  });
};
