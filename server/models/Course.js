const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: { type: String },
  instructor: { type: String, required: true },
  credits: { type: Number, required: true },
  maxSeats: { type: Number, default: 30 },
  enrolledStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  schedule: { type: String },
  department: { type: String },
  semester: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
