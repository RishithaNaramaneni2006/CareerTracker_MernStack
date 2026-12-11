const express = require('express');
const mongoose = require('mongoose');
const jobs = require('../controllers/jobController');

const router = express.Router();
router.use(require('../middleware/authMiddleware')); // login required

// Reject badly formed IDs before they reach the database
router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Invalid job ID' });
  }
  next();
});

router.route('/').get(jobs.getJobs).post(jobs.createJob);
router.route('/:id').get(jobs.getJob).put(jobs.updateJob).delete(jobs.deleteJob);

module.exports = router;
