const express = require('express');
const cors = require('cors');
const activityRoutes = require('./routes/activityRoutes');

const app = express();

// --- Middleware ---
app.use(cors());
app.use(express.json());

// --- Routes ---
app.use('/activity', activityRoutes);

// --- Health Check Route ---
app.get('/', (req, res) => {
  res.status(200).json({ message: 'User Activity Tracking API is running.' });
});

// --- Start Server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});