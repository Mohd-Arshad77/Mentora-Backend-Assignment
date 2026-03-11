const Student = require('../models/Student');

exports.createStudent = async (req, res) => {
  try {
    const { name, age } = req.body;

    if (!name || !age) {
      return res.status(400).json({ message: 'Name and age are required.' });
    }

    const student = await Student.create({
      name,
      age,
      parentId: req.user._id,
    });

    res.status(201).json({
      message: 'Student created successfully.',
      student,
    });
  } catch (error) {
    console.error('Create student error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
};

exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find({ parentId: req.user._id }).sort({ createdAt: -1 });

    res.json({ students });
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
};
