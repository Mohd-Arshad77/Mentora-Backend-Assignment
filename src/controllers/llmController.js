const { GoogleGenerativeAI } = require('@google/generative-ai');

function fallbackSummarize(text) {
  const sentences = text
    .replace(/([.!?])\s+/g, '$1|')
    .split('|')
    .map((s) => s.trim())
    .filter((s) => s.length > 20);

  const picks = sentences.slice(0, Math.min(5, sentences.length));
  const bullets = picks.map((s) => `• ${s}`).join('\n');
  return bullets;
}

exports.summarize = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({ message: 'Text is required and cannot be empty.' });
    }

    if (text.length < 50) {
      return res.status(400).json({ message: 'Text must be at least 50 characters long.' });
    }

    if (text.length > 8000) {
      return res.status(413).json({ message: 'Text exceeds the maximum allowed length of 8000 characters.' });
    }

    if (process.env.GEMINI_API_KEY) {
      try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

        const prompt = `Summarize the following text into 3-6 concise bullet points or a short paragraph under 120 words:\n\n${text}`;

        const result = await model.generateContent(prompt);
        const summary = result.response.text();

        return res.json({
          summary,
          model: 'gemini-2.0-flash',
        });
      } catch (llmError) {
        console.warn('Gemini API failed, using fallback summarizer:', llmError.message);
      }
    }

    const summary = fallbackSummarize(text);

    return res.json({
      summary,
      model: 'fallback-extractive',
    });
  } catch (error) {
    console.error('LLM summarization error:', error.message || error);

    return res.status(502).json({
      message: 'LLM provider failed. Please try again later.',
      error: error.message || 'Unknown error',
    });
  }
};
