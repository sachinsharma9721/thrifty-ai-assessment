const express = require('express');
const router = express.Router();
const {
  logActivity,
  getUserActivity,
  getUserActivitySummary
} = require('../controllers/activityController');

// Route to log a new activity
router.post('/', logActivity);

// Route to get the last 10 activities for a user
router.get('/:userId', getUserActivity);

// Route to get a summary of activities for a user
router.get('/:userId/summary', getUserActivitySummary);

module.exports = router;