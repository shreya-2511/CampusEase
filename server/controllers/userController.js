const User = require('../models/User');

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('studentInfo.enrolledCourses', 'code name instructor credits')
      .populate('studentInfo.eventsParticipated', 'title date location category')
      .select('-password');
    
    res.status(200).json({ 
      success: true,
      user 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};
