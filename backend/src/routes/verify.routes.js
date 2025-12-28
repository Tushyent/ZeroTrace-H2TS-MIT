const express = require("express");
const router = express.Router();

const {
  verifyQR,
  sendOtpController,
  verifyOtpController
} = require("../controllers/verify.controller");

/**
 * SECURITY SCANS QR
 * POST /api/security/verify
 */
router.post("/verify", verifyQR);

/**
 * VISITOR OTP LOGIN
 * POST /api/security/send-otp
 * POST /api/security/verify-otp
 */
router.post("/send-otp", sendOtpController);
router.post("/verify-otp", verifyOtpController);

module.exports = router;
