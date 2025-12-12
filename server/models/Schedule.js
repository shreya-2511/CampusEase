const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  day: { type: String, required: true, enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  room: { type: String },
  semester: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Schedule', scheduleSchema);
