// A simple in-memory store for user activities
const activities = [];


const logActivity = (req, res) => {
  const { userId, action } = req.body;

  if (!userId || !action) {
    return res.status(400).json({ error: 'userId and action are required fields.' });
  }

  // Create the new activity record with a server-generated timestamp
  const newActivity = {
    userId,
    action,
    timestamp: new Date().toISOString()
  };

  activities.push(newActivity);

  res.status(201).json({ message: 'Activity logged successfully.', activity: newActivity });
};


const getUserActivity = (req, res) => {
  const { userId } = req.params;

  // Filter activities for the given user
  const userActivities = activities.filter(act => act.userId === userId);

  // Get the last 10 records and format them as required
  const lastTenActivities = userActivities
    .slice(-10) // Get the last 10 items
    .map(({ action, timestamp }) => ({ action, timestamp })) 
    .reverse(); // Show the most recent first

  res.status(200).json(lastTenActivities);
};


const getUserActivitySummary = (req, res) => {
  const { userId } = req.params;

  const userActivities = activities.filter(act => act.userId === userId);

  // Use reduce to count the occurrences of each action type
  const summary = userActivities.reduce((acc, currentActivity) => {
    const { action } = currentActivity;
    acc[action] = (acc[action] || 0) + 1;
    return acc;
  }, {});

  res.status(200).json(summary);
};


module.exports = {
  logActivity,
  getUserActivity,
  getUserActivitySummary
};