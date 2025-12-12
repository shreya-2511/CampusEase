const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { 
  getAllCourses, 
  enrollInCourse, 
  unenrollFromCourse 
} = require('../controllers/courseController');

// Get all courses
router.get('/', getAllCourses);

// Enroll in a course (Student only)
router.post('/:courseId/enroll', protect, enrollInCourse);

// Unenroll from a course (Student only)
router.delete('/:courseId/unenroll', protect, unenrollFromCourse);

module.exports = router;
