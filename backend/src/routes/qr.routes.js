const express = require("express");
const router = express.Router();

const { generateQRToken } = require("../controllers/qr.controller");

router.get("/:visitId", generateQRToken);

module.exports = router;
