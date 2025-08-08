const applicationService = require("../services/application.service");

const applyToJob = async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;
    if (!req.file) return res.status(400).json({ error: "Resume is required" });

    const resumeUrl = `/uploads/${req.file.filename}`;
    const application = await applicationService.applyToJob({
      jobId,
      applicantId: req.user.id,
      resumeUrl,
      coverLetter,
    });

    res.status(201).json(application);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const getApplicationsByJob = async (req, res) => {
  try {
    const applications = await applicationService.getApplicationsByJob(
      req.params.jobId
    );
    res.json(applications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateApplicationStatus = async (req, res) => {
  try {
    const application = await applicationService.updateApplicationStatus(
      req.params.id,
      req.body.status
    );

    // Enqueue email notification
    await emailQueue.add({
      to: application.applicant.email,
      subject: `Your application status for job ${application.job.title} has changed`,
      text: `Your application status is now: ${application.status}`,
    });

    res.json(application);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = { applyToJob, getApplicationsByJob, updateApplicationStatus };
