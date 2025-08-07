const express = require('express');
const http = require('http');
const cors = require('cors');
const { initSocket } = require('./services/socketService');
const messageRoutes = require('./routes/messageRoutes');

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/messages', messageRoutes);

// Initialize Socket.IO
initSocket(server);

// Start Server
const PORT = 4000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Chat storage is now in-memory (data will be lost on restart).');
});