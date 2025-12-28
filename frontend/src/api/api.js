import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

export default api;

/**
 * =========================
 * VISITOR OTP APIs
 * =========================
 */
export const sendOtp = (email) => {
  return api.post("/security/send-otp", { email });
};

export const verifyOtp = (email, otp) => {
  return api.post("/security/verify-otp", { email, otp });
};

/**
 * =========================
 * SECURITY QR VERIFY
 * =========================
 */
export const verifyQR = (qrData) => {
  return api.post("/security/verify", qrData);
};

/**
 * =========================
 * EXISTING / FUTURE QR APIs
 * =========================
 */
// export const getQRToken = (visitId) => {
//   return api.get(`/qr/${visitId}`);
// };
