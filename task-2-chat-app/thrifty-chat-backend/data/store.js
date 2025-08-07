let messages = [];
let messageIdCounter = 0;

const addMessage = (messageData) => {
  const newMessage = {
    id: messageIdCounter++,
    userId: messageData.userId,
    text: messageData.text,
    sentiment: 'pending',
    createdAt: new Date().toISOString()
  };
  messages.push(newMessage);
  return newMessage;
};

const getMessages = () => {
  return messages;
};

const updateMessageSentiment = (messageId, newSentiment) => {
  const messageIndex = messages.findIndex(msg => msg.id === messageId);
  if (messageIndex !== -1) {
    messages[messageIndex].sentiment = newSentiment;
    return messages[messageIndex];
  }
  return null; 
};

module.exports = {
  addMessage,
  getMessages,
  updateMessageSentiment
};