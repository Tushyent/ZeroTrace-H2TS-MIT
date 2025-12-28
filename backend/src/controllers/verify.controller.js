const {
  verifyToken,
  generateOtp,
  validateOtp
} = require("../services/verify.service");

const { sendOtpMail } = require("../services/mail.service");
const { generateSignedToken } = require("../services/token.service");

/**
 * =========================
 * SECURITY QR VERIFICATION
 * POST /api/security/verify
 * =========================
 */
exports.verifyQR = async (req, res) => {
  try {
    const { payload, signature } = req.body;

    if (!payload || !signature) {
      return res.status(400).json({ error: "Invalid QR data" });
    }

    verifyToken(payload, signature);

    res.json({
      status: "VALID",
      access_areas: payload.access_areas,
      visitor_type: payload.visitor_type,
      valid_till: payload.exp,
    });
  } catch (err) {
    res.status(400).json({
      status: "INVALID",
      error: err.message,
    });
  }
};

/**
 * =========================
 * SEND OTP
 * POST /api/security/send-otp
 * =========================
 */
exports.sendOtpController = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: "Email required" });
    }

    const otp = generateOtp(email);
    await sendOtpMail(email, otp);

    res.json({ message: "OTP sent successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to send OTP" });
  }
};

/**
 * =========================
 * VERIFY OTP + GENERATE QR TOKEN
 * POST /api/security/verify-otp
 * =========================
 */
exports.verifyOtpController = (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!validateOtp(email, otp)) {
      return res.status(401).json({ error: "Invalid OTP" });
    }

    // 🔐 Payload that will be embedded in QR
    const payload = {
      visitor_type: "student",
      visit_date: "2025-01-18",
      in_time: "10:30",
      out_time: "14:00",
      access_areas: ["CSE", "Library", "Lab", "Hostel"]
    };

    const token = generateSignedToken(payload);

    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: "OTP verification failed" });
  }
};
