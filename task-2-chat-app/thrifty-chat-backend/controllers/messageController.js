const store = require('../data/store');

const getMessages = (req, res) => {
  const messages = store.getMessages();
  res.status(200).json(messages);
};

const createMessage = (req, res) => {
  const { userId, text } = req.body;
  if (!userId || !text) {
    return res.status(400).json({ error: 'userId and text are required' });
  }

  const newMessage = store.addMessage({ userId, text });

  res.status(201).json(newMessage);
};

module.exports = { getMessages, createMessage };