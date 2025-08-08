const Queue = require("bull");
const nodemailer = require("nodemailer");

const emailQueue = new Queue("email", {
  redis: { url: process.env.REDIS_URL || "redis://localhost:6379" },
});

// Configure nodemailer transporter (example using Gmail)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

emailQueue.process(async (job) => {
  const { to, subject, text } = job.data;
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject,
    text,
  });
});

module.exports = emailQueue;
