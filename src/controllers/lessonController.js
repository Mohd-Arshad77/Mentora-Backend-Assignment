const Lesson = require('../models/Lesson');

exports.createLesson = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required.' });
    }

    const lesson = await Lesson.create({
      title,
      description,
      mentorId: req.user._id,
    });

    res.status(201).json({
      message: 'Lesson created successfully.',
      lesson,
    });
  } catch (error) {
    console.error('Create lesson error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
};

exports.getLessons = async (req, res) => {
  try {
    const lessons = await Lesson.find().populate('mentorId', 'name email');
    res.json({ lessons });
  } catch (error) {
    console.error('Get lessons error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
};
