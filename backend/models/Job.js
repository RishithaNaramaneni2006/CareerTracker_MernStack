const mongoose = require('mongoose');

const STATUSES = ['Applied', 'Assessment', 'Interview', 'Selected', 'Rejected'];

const jobSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    company: { type: String, required: [true, 'Company is required'], trim: true },
    role: { type: String, required: [true, 'Role is required'], trim: true },
    location: { type: String, trim: true },
    appliedDate: { type: Date, default: Date.now },
    notes: { type: String, trim: true, maxlength: 1000 },
    status: { type: String, enum: STATUSES, default: 'Applied' },
    statusChangedAt: Date,
    nextActionDate: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Job', jobSchema);