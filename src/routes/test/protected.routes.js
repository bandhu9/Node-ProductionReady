const express = require("express");
const router = express.Router();

const { protect, authorize } = require("../../middlewares/auth.middleware");

router.get("/user", protect, (req, res) => {
  res.json({ message: "Hello, authenticated user!", user: req.user });
});

router.get("/admin", protect, authorize("admin"), (req, res) => {
  res.json({ message: "Hello, admin!" });
});

router.get("/recruiter", protect, authorize("recruiter"), (req, res) => {
  res.json({ message: "Hello, recruiter!" });
});

module.exports = router;
