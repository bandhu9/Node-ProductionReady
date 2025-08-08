const Job = require("../models/Job");

const createJob = async (data) => {
  const job = await Job.create(data);
  return job;
};

const getJobs = async (filter = {}, options = {}) => {
  // options can include pagination, sorting
  const jobs = await Job.find(filter)
    .populate("postedBy", "name email")
    .skip(options.skip || 0)
    .limit(options.limit || 10)
    .sort({ createdAt: -1 });
  return jobs;
};

const getJobById = async (id) => {
  const job = await Job.findById(id).populate("postedBy", "name email");
  return job;
};

const updateJob = async (id, data) => {
  const job = await Job.findByIdAndUpdate(id, data, { new: true });
  return job;
};

const deleteJob = async (id) => {
  await Job.findByIdAndDelete(id);
};

module.exports = {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
};
