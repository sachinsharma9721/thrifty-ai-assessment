// services/socketService.js

const { Server } = require("socket.io");
const store = require('../data/store');
const { analyzeSentiment } = require('./sentimentService');

const initSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:3000",
      methods: ["GET", "POST"]
    }
  });

  io.on('connection', (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    socket.on('userJoined', (username) => {
      socket.broadcast.emit('message', {
        id: new Date().getTime(),
        text: `${username} has joined the chat 👋`,
        type: 'notification'
      });
    });

    socket.on('sendMessage', (messageData) => {
      const newMessage = store.addMessage(messageData);

      io.emit('message', newMessage);

      setTimeout(() => {
        const sentiment = analyzeSentiment(newMessage.text);
        
        const updatedMessage = store.updateMessageSentiment(newMessage.id, sentiment);

        if (updatedMessage) {
          io.emit('sentimentUpdate', updatedMessage);
        }
      }, 3000);
    });

    socket.on('disconnect', () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });

  return io;
};

module.exports = { initSocket };