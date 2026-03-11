const Booking = require('../models/Booking');
const Student = require('../models/Student');

exports.createBooking = async (req, res) => {
  try {
    const { studentId, lessonId } = req.body;

    if (!studentId || !lessonId) {
      return res.status(400).json({ message: 'studentId and lessonId are required.' });
    }

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: 'Student not found.' });
    }

    if (student.parentId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only book your own students.' });
    }

    const booking = await Booking.create({ studentId, lessonId });

    res.status(201).json({
      message: 'Booking created successfully.',
      booking,
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
};
