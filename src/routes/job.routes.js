const express = require("express");
const router = express.Router();
const cache = require("../middlewares/cache.middleware");

const jobController = require("../controllers/job.controller");
const { protect, authorize } = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");
const {
  jobCreateSchema,
  jobUpdateSchema,
} = require("../validations/job.validation");

// Anyone can view jobs
// router.get("/", jobController.getJobs);
router.get("/", cache("jobs"), jobController.getJobs);
router.get("/:id", jobController.getJobById);

// Only recruiters and admins can create/update/delete
// router.post(
//   "/",
//   protect,
//   authorize("recruiter", "admin"),
//   jobController.createJob
// );
// router.put(
//   "/:id",
//   protect,
//   authorize("recruiter", "admin"),
//   jobController.updateJob
// );
router.post(
  "/",
  protect,
  authorize("recruiter", "admin"),
  validate(jobCreateSchema),
  jobController.createJob
);

router.put(
  "/:id",
  protect,
  authorize("recruiter", "admin"),
  validate(jobUpdateSchema),
  jobController.updateJob
);
router.delete(
  "/:id",
  protect,
  authorize("recruiter", "admin"),
  jobController.deleteJob
);

module.exports = router;
