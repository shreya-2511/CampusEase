const mongoose = require('mongoose');

const enrolledStudentSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  enrolledAt: { type: Date, default: Date.now },
  status: { type: String, enum: ['registered', 'attended', 'cancelled'], default: 'registered' }
}, { _id: false });

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  location: { type: String, required: true },
  category: { type: String, required: true },
  image: { type: String },
  attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  enrolledStudents: [enrolledStudentSchema],
  maxAttendees: { type: Number },
  status: { type: String, enum: ['upcoming', 'ongoing', 'past'], default: 'upcoming' }
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);
