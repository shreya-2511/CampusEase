// controllers/courseController.js
const Course = require('../models/Course');
const User = require('../models/User');

// Get all courses
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate('enrolledStudents', 'firstName lastName email')
      .sort({ code: 1 });
    
    res.status(200).json({
      success: true,
      count: courses.length,
      data: courses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching courses',
      error: error.message
    });
  }
};

// Enroll in course (Student)
exports.enrollInCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.id;

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    // Check if already enrolled
    if (course.enrolledStudents.includes(userId)) {
      return res.status(400).json({
        success: false,
        message: 'You are already enrolled in this course'
      });
    }

    // Check max seats
    if (course.maxSeats && course.enrolledStudents.length >= course.maxSeats) {
      return res.status(400).json({
        success: false,
        message: 'Course is full, cannot enroll'
      });
    }

    // Add to course enrolledStudents
    course.enrolledStudents.push(userId);
    await course.save();

    // Add to user's enrolledCourses array
    await User.findByIdAndUpdate(
      userId,
      { $addToSet: { 'studentInfo.enrolledCourses': courseId } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Enrolled in course successfully',
      data: course
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error enrolling in course',
      error: error.message
    });
  }
};

// Unenroll from course (Student)
exports.unenrollFromCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.user.id;

    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    // Remove from course enrolledStudents
    course.enrolledStudents = course.enrolledStudents.filter(
      id => id.toString() !== userId
    );
    await course.save();

    // Remove from user's enrolledCourses array
    await User.findByIdAndUpdate(
      userId,
      { $pull: { 'studentInfo.enrolledCourses': courseId } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Unenrolled from course successfully',
      data: course
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error unenrolling from course',
      error: error.message
    });
  }
};

