const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema(
  {
    lessonId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lesson',
      required: [true, 'Lesson reference is required'],
    },
    date: {
      type: Date,
      required: [true, 'Session date is required'],
    },
    topic: {
      type: String,
      required: [true, 'Session topic is required'],
      trim: true,
    },
    summary: {
      type: String,
      required: [true, 'Session summary is required'],
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Session', sessionSchema);
