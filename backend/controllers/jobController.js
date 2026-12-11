const Job = require('../models/Job');

// Only these fields can be set by the client
const FIELDS = ['company', 'role', 'location', 'appliedDate', 'notes', 'status', 'nextActionDate'];

function pickFields(body = {}) {
  return Object.fromEntries(
    FIELDS.filter((key) => body[key] !== undefined).map((key) => [key, body[key]])
  );
}

const notFound = (res) => res.status(404).json({ message: 'Job not found' });
const mine = (req) => ({ _id: req.params.id, user: req.userId });

exports.createJob = async (req, res) => {
  const job = await Job.create({
    ...pickFields(req.body),
    user: req.userId,
    statusChangedAt: new Date(),
  });
  res.status(201).json(job);
};

exports.getJobs = async (req, res) => {
  const { search, status } = req.query;
  const filter = { user: req.userId };
  if (typeof search === 'string' && search) {
    const safe = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.company = { $regex: safe, $options: 'i' };
  }
  if (typeof status === 'string' && status) filter.status = status;
  res.json(await Job.find(filter).sort({ appliedDate: -1 }));
};

exports.getJob = async (req, res) => {
  const job = await Job.findOne(mine(req));
  if (!job) return notFound(res);
  res.json(job);
};

exports.updateJob = async (req, res) => {
  const job = await Job.findOne(mine(req));
  if (!job) return notFound(res);
  const updates = pickFields(req.body);
  if (updates.appliedDate === null) {
    job.appliedDate = undefined;
    delete updates.appliedDate;
  }
  job.set(updates);
  // Restart the 7-day count only when the status really changes
  if (job.isModified('status')) job.statusChangedAt = new Date();
  await job.save();
  res.json(job);
};

exports.deleteJob = async (req, res) => {
  const job = await Job.findOneAndDelete(mine(req));
  if (!job) return notFound(res);
  res.json({ message: 'Job deleted' });
};