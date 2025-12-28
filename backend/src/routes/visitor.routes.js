const express = require("express");
const router = express.Router();

const { applyVisitor } = require("../controllers/visitor.controller");

router.post("/apply", applyVisitor);

module.exports = router;
