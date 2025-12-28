const transporter = require("../config/mail");

/**
 * =========================
 * ADMIN → APPROVAL MAIL
 * =========================
 */
exports.sendApprovalMail = async (data) => {
  const { email, name, visit_date, in_time, out_time, token, qrDataUrl } = data;

  const html = `
    <h3>Campus Visit Approved</h3>
    <p>Hello ${name},</p>

    <p><b>Date:</b> ${visit_date}</p>
    <p><b>Time:</b> ${in_time} - ${out_time}</p>

    <p><b>Your Token (ID):</b></p>
    <p>${token}</p>

    <p>Please show this to get the QR at the gate.</p>
  `;

  await transporter.sendMail({
    from: process.env.MAIL_USER,
    to: email,
    subject: "Visit Approved",
    html,
  });
};

/**
 * =========================
 * ADMIN → REJECTION MAIL
 * =========================
 */
exports.sendRejectionMail = async ({ email, name }) => {
  const html = `
    <h3>Campus Visit Rejected</h3>
    <p>Hello ${name},</p>
    <p>Sorry, your visit request has been rejected.</p>
  `;

  await transporter.sendMail({
    from: process.env.MAIL_USER,
    to: email,
    subject: "Visit Rejected",
    html,
  });
};

/**
 * =========================
 * VISITOR → OTP MAIL (NEW)
 * =========================
 */
exports.sendOtpMail = async (email, otp) => {
  const html = `
    <h3>OTP Verification</h3>
    <p>Your OTP is:</p>
    <h2>${otp}</h2>
    <p>This OTP is valid for 5 minutes.</p>
  `;

  await transporter.sendMail({
    from: process.env.MAIL_USER,
    to: email,
    subject: "Your OTP for Campus Entry",
    html,
  });
};
