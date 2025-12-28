const { getPayloadByVisitId } = require("../services/payload.service");
const { generateEphemeralToken } = require("../services/token.service");

exports.generateQRToken = async (req, res) => {
  const { visitId } = req.params;
  console.log("QR REQUEST ID:", visitId);

  try {
    const payload = await getPayloadByVisitId(visitId);
    console.log("QR PAYLOAD:", payload);

    const token = generateEphemeralToken(payload);
    res.json(token);
  } catch (err) {
    console.error("QR ERROR:", err.message);
    res.status(400).json({ error: err.message });
  }
};
