const Application = require("../models/Application");

const applyToJob = async ({ jobId, applicantId, resumeUrl, coverLetter }) => {
  const existing = await Application.findOne({
    job: jobId,
    applicant: applicantId,
  });
  if (existing) throw new Error("You have already applied to this job");

  const application = await Application.create({
    job: jobId,
    applicant: applicantId,
    resumeUrl,
    coverLetter,
  });
  return application;
};

const getApplicationsByJob = async (jobId) => {
  return await Application.find({ job: jobId }).populate(
    "applicant",
    "name email"
  );
};

const updateApplicationStatus = async (applicationId, status) => {
  const app = await Application.findByIdAndUpdate(
    applicationId,
    { status },
    { new: true }
  );
  return app;
};

module.exports = { applyToJob, getApplicationsByJob, updateApplicationStatus };
