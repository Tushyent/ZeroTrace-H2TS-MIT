const express = require("express");
const router = express.Router();

const {
  getAllRequests,
  approveRequest,
  rejectRequest,
  updateAccessAreas,
} = require("../controllers/admin.controller");

router.get("/requests", getAllRequests);
router.patch("/approve/:id", approveRequest);
router.patch("/reject/:id", rejectRequest);
router.patch("/areas/:id", updateAccessAreas);

module.exports = router;
