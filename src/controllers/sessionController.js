const Session = require('../models/Session');

exports.createSession = async (req, res) => {
  try {
    const { lessonId, date, topic, summary } = req.body;

    if (!lessonId || !date || !topic || !summary) {
      return res.status(400).json({ message: 'lessonId, date, topic, and summary are required.' });
    }

    const session = await Session.create({ lessonId, date, topic, summary });

    res.status(201).json({
      message: 'Session created successfully.',
      session,
    });
  } catch (error) {
    console.error('Create session error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
};

exports.getSessionsByLesson = async (req, res) => {
  try {
    const { id } = req.params;

    const sessions = await Session.find({ lessonId: id }).sort({ date: -1 });

    res.json({ sessions });
  } catch (error) {
    console.error('Get sessions error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
};
