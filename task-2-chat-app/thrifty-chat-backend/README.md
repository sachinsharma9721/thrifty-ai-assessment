Real-Time Chat Backend (Node.js)
This is the server-side application for the Thrifty AI Real-Time Chat project. It is built with Node.js, Express, and Socket.io to handle real-time communication, message processing, and sentiment analysis.

This version uses a simple in-memory array for message storage, meaning all chat data will be cleared when the server restarts.

✨ Features
Real-Time Communication: Uses Socket.io to broadcast messages and updates to all connected clients instantly.

Asynchronous Sentiment Analysis: Simulates a 3-second delay for sentiment analysis on each message and updates clients in real-time.

Structured & Scalable: Organized into a clean structure for better maintainability.

User Presence: Handles user connection, disconnection, and broadcasts notifications when a new user joins.

REST API: Provides a basic REST endpoint to fetch chat history.

🛠️ Setup and Installation
Prerequisites
Node.js (version 14.x or newer)

npm (Node Package Manager) or yarn

Instructions
Navigate to the Backend Directory
Open your terminal and change into the backend project's directory:

cd thrifty-chat-backend

Install Dependencies
Install all the required npm packages:

npm install

Start the Server
Run the start script to launch the server:

npm start

Verify the Server is Running
You should see a confirmation message in your terminal: Server is running on http://localhost:4000. The server is now ready to accept connections from the frontend client.

🔌 API and Events
REST Endpoints
GET /api/messages: Returns an array of all messages currently stored in memory.

WebSocket Events
The server listens for and emits the following Socket.io events:

Receives userJoined: When a client connects and sends their username.

Receives sendMessage: When a client sends a new chat message.

Emits message: Broadcasts a new message or a user notification to all clients.

Emits sentimentUpdate: Broadcasts an update with the analyzed sentiment for a specific message.