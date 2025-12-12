const Course = require('../models/Course');
const User = require('../models/User');
const Announcement = require('../models/Announcement');

// @desc    Get faculty's assigned courses
// @route   GET /api/faculty/courses
// @access  Private/Faculty
exports.getAssignedCourses = async (req, res) => {
  try {
    const faculty = await User.findById(req.user._id).populate('facultyInfo.assignedCourses');
    
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }

    res.json({
      success: true,
      data: faculty.facultyInfo.assignedCourses || []
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get students enrolled in faculty's courses
// @route   GET /api/faculty/students
// @access  Private/Faculty
exports.getEnrolledStudents = async (req, res) => {
  try {
    const { courseId } = req.query;

    let query = { role: 'student' };
    
    if (courseId) {
      query['studentInfo.enrolledCourses'] = courseId;
    } else {
      // Get all students enrolled in any of faculty's courses
      const faculty = await User.findById(req.user._id);
      query['studentInfo.enrolledCourses'] = {
        $in: faculty.facultyInfo.assignedCourses || []
      };
    }

    const students = await User.find(query)
      .select('-password')
      .populate('studentInfo.enrolledCourses', 'code name')
      .sort({ 'studentInfo.semester': 1, lastName: 1 });

    res.json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create announcement
// @route   POST /api/faculty/announcements
// @access  Private/Faculty
exports.createAnnouncement = async (req, res) => {
  try {
    const { title, content, priority, targetAudience, expiresAt } = req.body;

    const announcement = await Announcement.create({
      title,
      content,
      createdBy: req.user._id,
      priority: priority || 'normal',
      targetAudience: targetAudience || 'all',
      expiresAt
    });

    res.status(201).json({
      success: true,
      data: announcement
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update course details (for assigned courses)
// @route   PUT /api/faculty/courses/:id
// @access  Private/Faculty
exports.updateCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Check if faculty is assigned to this course
    const faculty = await User.findById(req.user._id);
    if (!faculty.facultyInfo.assignedCourses.includes(req.params.id)) {
      return res.status(403).json({ 
        message: 'You are not assigned to this course' 
      });
    }

    const { description, schedule, syllabus, resources } = req.body;

    if (description) course.description = description;
    if (schedule) course.schedule = schedule;
    if (syllabus) course.syllabus = syllabus;
    if (resources) course.resources = resources;

    await course.save();

    res.json({
      success: true,
      data: course
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get faculty dashboard stats
// @route   GET /api/faculty/stats
// @access  Private/Faculty
exports.getDashboardStats = async (req, res) => {
  try {
    const faculty = await User.findById(req.user._id).populate('facultyInfo.assignedCourses');
    
    const assignedCourses = faculty.facultyInfo.assignedCourses || [];
    const courseIds = assignedCourses.map(c => c._id);

    // Count students enrolled in faculty's courses
    const totalStudents = await User.countDocuments({
      role: 'student',
      'studentInfo.enrolledCourses': { $in: courseIds }
    });

    // Count announcements created by faculty
    const totalAnnouncements = await Announcement.countDocuments({
      createdBy: req.user._id
    });

    res.json({
      success: true,
      data: {
        assignedCourses: assignedCourses.length,
        totalStudents,
        totalAnnouncements,
        department: faculty.facultyInfo.department,
        designation: faculty.facultyInfo.designation
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Mark attendance for a course
// @route   POST /api/faculty/courses/:id/attendance
// @access  Private/Faculty
exports.markAttendance = async (req, res) => {
  try {
    const { date, attendees } = req.body; // attendees is array of student IDs

    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Verify faculty is assigned to course
    const faculty = await User.findById(req.user._id);
    if (!faculty.facultyInfo.assignedCourses.includes(req.params.id)) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Add attendance record (you may need to add attendance field to Course model)
    if (!course.attendance) course.attendance = [];
    
    course.attendance.push({
      date: date || new Date(),
      presentStudents: attendees,
      markedBy: req.user._id
    });

    await course.save();

    res.json({
      success: true,
      message: 'Attendance marked successfully'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
