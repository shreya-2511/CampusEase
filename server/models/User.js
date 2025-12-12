const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  idNumber: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['student', 'faculty'], 
    default: 'student',
    required: true 
  },
  profilePhoto: { type: String },
  isVerified: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  
  // Student-specific fields
  studentInfo: {
    semester: { type: Number, min: 1, max: 8 },
    department: { type: String },
    enrollmentYear: { type: Number },
    cgpa: { type: Number, min: 0, max: 10 },
    enrolledCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
    eventsParticipated: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Event' }]
  },
  
  // Faculty-specific fields
  facultyInfo: {
    department: { type: String },
    designation: { type: String }, // Professor, Associate Professor, Assistant Professor
    specialization: { type: String },
    officeRoom: { type: String },
    officeHours: { type: String },
    assignedCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }]
  }
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);