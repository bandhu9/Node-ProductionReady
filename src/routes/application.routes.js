const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");
const applicationController = require("../controllers/application.controller");

// Apply to a job (applicant only)
router.post(
  "/",
  protect,
  authorize("applicant"),
  upload.single("resume"),
  applicationController.applyToJob
);

// Get all applications for a job (recruiter, admin only)
router.get(
  "/job/:jobId",
  protect,
  authorize("recruiter", "admin"),
  applicationController.getApplicationsByJob
);

// Update application status (recruiter, admin only)
router.put(
  "/:id/status",
  protect,
  authorize("recruiter", "admin"),
  applicationController.updateApplicationStatus
);

module.exports = router;
