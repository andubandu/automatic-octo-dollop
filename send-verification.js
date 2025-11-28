require('dotenv').config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GOOGLE_EMAIL,
    pass: process.env.GOOGLE_PASSPHRASE
  }
});

function verificationHtml(name, code) {
  return `
    <div style="font-family: Arial; padding: 30px;">
      <h2 style="color: #4B0082;">Verify Your Email</h2>
      <p>Hello <b>${name}</b>,</p>
      <p>Use this code to finish signing up:</p>
      <div style="padding: 15px; background: #FFD54F; text-align:center; font-size:24px; font-weight:bold;">
        ${code}
      </div>
      <p style="margin-top:20px;">This code expires in 15 minutes.</p>
    </div>
  `;
}

function welcomeHtml(name) {
  return `
    <div style="font-family: Arial; padding: 30px;">
      <h2 style="color:#4B0082;">Welcome aboard</h2>
      <p><b>${name}</b>, you're all set. Your email is verified and your account is ready.</p>
      <p>Thanks for joining our platform.</p>
    </div>
  `;
}

async function sendVerificationEmail({ email, name, code }) {
  await transporter.sendMail({
    from: process.env.GOOGLE_EMAIL,
    to: email,
    subject: 'Your Verification Code',
    text: `Hello ${name}, your verification code is ${code}`,
    html: verificationHtml(name, code)
  });
  return { success: true };
}

async function sendWelcomeEmail({ email, name }) {
  await transporter.sendMail({
    from: process.env.GOOGLE_EMAIL,
    to: email,
    subject: 'Welcome',
    text: `Welcome ${name}, your email is now verified.`,
    html: welcomeHtml(name)
  });
  return { success: true };
}

module.exports = {
  sendVerificationEmail,
  sendWelcomeEmail
};
