const crypto = require("crypto");

const PRIVATE_KEY = process.env.PRIVATE_KEY.replace(/\\n/g, "\n");
const PUBLIC_KEY = process.env.PUBLIC_KEY.replace(/\\n/g, "\n");

function signPayload(payload) {
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(JSON.stringify(payload));
  signer.end();
  return signer.sign(PRIVATE_KEY, "base64");
}

function verifyPayload(payload, signature) {
  const verifier = crypto.createVerify("RSA-SHA256");
  verifier.update(JSON.stringify(payload));
  verifier.end();
  return verifier.verify(PUBLIC_KEY, signature, "base64");
}

module.exports = {
  signPayload,
  verifyPayload
};
