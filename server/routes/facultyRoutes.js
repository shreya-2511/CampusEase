const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const {
  getAssignedCourses,
  getEnrolledStudents,
  createAnnouncement,
  updateCourse,
  getDashboardStats,
  markAttendance
} = require('../controllers/facultyController');

// All routes require authentication and faculty role
router.use(protect);
router.use(authorize('faculty', 'admin'));

// Dashboard
router.get('/stats', getDashboardStats);

// Courses
router.get('/courses', getAssignedCourses);
router.put('/courses/:id', updateCourse);
router.post('/courses/:id/attendance', markAttendance);

// Students
router.get('/students', getEnrolledStudents);

// Announcements
router.post('/announcements', createAnnouncement);

module.exports = router;
