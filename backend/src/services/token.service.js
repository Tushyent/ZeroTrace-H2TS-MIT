const { signPayload, verifyPayload } = require("../config/crypto");

/**
 * =================================
 * EXISTING: ADMIN / VISITOR QR TOKEN
 * =================================
 */
function generateEphemeralToken(payload) {
  const issuedAt = Date.now();
  const expiresAt = issuedAt + (4 * 60 * 60 * 1000); // 4 hours

  const tokenPayload = {
    ...payload,
    iat: issuedAt,
    exp: expiresAt
  };

  const signature = signPayload(tokenPayload);

  return {
    payload: tokenPayload,
    signature
  };
}

function verifyEphemeralToken(token) {
  const { payload, signature } = token;

  if (Date.now() > payload.exp) {
    return { valid: false, reason: "Expired token" };
  }

  const valid = verifyPayload(payload, signature);
  return { valid };
}

/**
 * =================================
 * NEW: OTP LOGIN → SIGNED QR TOKEN
 * =================================
 */
function generateSignedToken(payload) {
  const issuedAt = Date.now();
  const expiresAt = issuedAt + (6 * 60 * 60 * 1000); // 6 hours

  const tokenPayload = {
    ...payload,
    iat: issuedAt,
    exp: expiresAt
  };

  const signature = signPayload(tokenPayload);

  return {
    payload: tokenPayload,
    signature
  };
}

module.exports = {
  generateEphemeralToken,
  verifyEphemeralToken,
  generateSignedToken
};
