const crypto = require("crypto");

const PUBLIC_KEY = process.env.PUBLIC_KEY;

// -------------------------------
// QR VERIFICATION (EXISTING LOGIC)
// -------------------------------
function verifyToken(payload, signature) {
  const data = JSON.stringify(payload);

  const verify = crypto.createVerify("RSA-SHA256");
  verify.update(data);
  verify.end();

  const isValid = verify.verify(PUBLIC_KEY, signature, "base64");

  if (!isValid) {
    throw new Error("Invalid signature");
  }

  // Expiry check
  if (payload.exp && Date.now() > payload.exp) {
    throw new Error("QR expired");
  }

  return true;
}

// -------------------------------
// OTP LOGIC (NEW, ISOLATED)
// -------------------------------
const otpStore = new Map();

/**
 * Generate and store OTP
 */
function generateOtp(email) {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore.set(email, {
    otp,
    expiresAt: Date.now() + 5 * 60 * 1000 // 5 minutes
  });
  return otp;
}

/**
 * Validate OTP
 */
function validateOtp(email, otp) {
  const record = otpStore.get(email);
  if (!record) return false;

  if (Date.now() > record.expiresAt) {
    otpStore.delete(email);
    return false;
  }

  if (record.otp !== otp) return false;

  otpStore.delete(email);
  return true;
}

module.exports = {
  verifyToken,
  generateOtp,
  validateOtp
};
