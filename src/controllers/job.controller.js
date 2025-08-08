const jobService = require("../services/job.service");

const createJob = async (req, res) => {
  try {
    const jobData = {
      ...req.body,
      postedBy: req.user.id,
    };
    const job = await jobService.createJob(jobData);
    res.status(201).json(job);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const getJobs = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const jobs = await jobService.getJobs(
      {},
      { skip: parseInt(skip), limit: parseInt(limit) }
    );
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getJobById = async (req, res) => {
  try {
    const job = await jobService.getJobById(req.params.id);
    if (!job) return res.status(404).json({ error: "Job not found" });
    res.json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateJob = async (req, res) => {
  try {
    const job = await jobService.getJobById(req.params.id);
    if (!job) return res.status(404).json({ error: "Job not found" });

    // Only postedBy user or admin can update
    if (
      job.postedBy._id.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ error: "Forbidden" });
    }

    const updatedJob = await jobService.updateJob(req.params.id, req.body);
    res.json(updatedJob);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const deleteJob = async (req, res) => {
  try {
    const job = await jobService.getJobById(req.params.id);
    if (!job) return res.status(404).json({ error: "Job not found" });

    // Only postedBy user or admin can delete
    if (
      job.postedBy._id.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ error: "Forbidden" });
    }

    await jobService.deleteJob(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createJob, getJobs, getJobById, updateJob, deleteJob };
