
const analyzeSentiment = (text) => {
  const lowerText = text.toLowerCase();
  const positiveWords = ["happy", "love", "great", "excellent", "good"];
  const negativeWords = ["sad", "angry", "bad", "terrible", "horrible"];

  if (positiveWords.some(word => lowerText.includes(word))) {
    return 'positive';
  }
  if (negativeWords.some(word => lowerText.includes(word))) {
    return 'negative';
  }
  return 'neutral';
};

module.exports = { analyzeSentiment };