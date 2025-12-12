const Event = require('../models/Event');

// Get all events
exports.getAllEvents = async (req, res) => {
  try {
    console.log('📥 GET /api/events - Fetching all events');
    const events = await Event.find()
      .populate('attendees', 'firstName lastName email')
      .sort({ date: 1 });
    
    console.log(`✅ Found ${events.length} events`);
    
    res.status(200).json({
      success: true,
      count: events.length,
      data: events
    });
  } catch (error) {
    console.error('❌ Error fetching events:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching events',
      error: error.message
    });
  }
};

// Get event by ID
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('attendees', 'firstName lastName email');
    
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.status(200).json({
      success: true,
      data: event
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching event',
      error: error.message
    });
  }
};

// Create event (Faculty only)
exports.createEvent = async (req, res) => {
  try {
    console.log('📝 POST /api/events - Creating event');
    console.log('User:', req.user?.email, 'Role:', req.user?.role);
    console.log('Request body:', req.body);
    
    const { title, description, date, time, location, category, image, maxAttendees } = req.body;

    // Validate required fields
    if (!title || !date || !time || !location || !category) {
      console.log('❌ Missing required fields');
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    // Combine date and time
    const eventDateTime = new Date(`${date}T${time}`);

    const event = await Event.create({
      title,
      description: description || '',
      date: eventDateTime,
      time,
      location,
      category,
      image: image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=400&fit=crop',
      maxAttendees: maxAttendees || 100,
      status: 'upcoming'
    });

    console.log('✅ Event created:', event._id);
    
    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      data: event
    });
  } catch (error) {
    console.error('❌ Error creating event:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error creating event',
      error: error.message
    });
  }
};

// Update event (Faculty only)
exports.updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, date, time, location, category, image, maxAttendees, status } = req.body;

    let event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Update fields
    if (title) event.title = title;
    if (description) event.description = description;
    if (date && time) {
      event.date = new Date(`${date}T${time}`);
      event.time = time;
    }
    if (location) event.location = location;
    if (category) event.category = category;
    if (image) event.image = image;
    if (maxAttendees) event.maxAttendees = maxAttendees;
    if (status) event.status = status;

    await event.save();

    res.status(200).json({
      success: true,
      message: 'Event updated successfully',
      data: event
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating event',
      error: error.message
    });
  }
};

// Delete event (Faculty only)
exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Event deleted successfully',
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting event',
      error: error.message
    });
  }
};

// Register for event (Student)
exports.registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const userId = req.user.id;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Check if already registered
    if (event.attendees.includes(userId)) {
      return res.status(400).json({
        success: false,
        message: 'You are already registered for this event'
      });
    }

    // Check max attendees
    if (event.maxAttendees && event.attendees.length >= event.maxAttendees) {
      return res.status(400).json({
        success: false,
        message: 'Event is full, cannot register'
      });
    }

    // Add to attendees array
    event.attendees.push(userId);

    // Add to enrolledStudents array with student info
    event.enrolledStudents.push({
      studentId: userId,
      name: `${req.user.firstName} ${req.user.lastName}`,
      email: req.user.email,
      status: 'registered'
    });

    await event.save();

    // Update user's eventsParticipated array
    const User = require('../models/User');
    await User.findByIdAndUpdate(
      userId,
      { $addToSet: { 'studentInfo.eventsParticipated': eventId } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Registered for event successfully',
      data: event
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error registering for event',
      error: error.message
    });
  }
};

// Unregister from event
exports.unregisterFromEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const userId = req.user.id;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Remove from attendees
    event.attendees = event.attendees.filter(id => id.toString() !== userId);

    // Remove from enrolledStudents
    event.enrolledStudents = event.enrolledStudents.filter(
      student => student.studentId.toString() !== userId
    );

    await event.save();

    // Remove from user's eventsParticipated array
    const User = require('../models/User');
    await User.findByIdAndUpdate(
      userId,
      { $pull: { 'studentInfo.eventsParticipated': eventId } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Unregistered from event successfully',
      data: event
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error unregistering from event',
      error: error.message
    });
  }
};

// Get events by category
exports.getEventsByCategory = async (req, res) => {
  try {
    const { category } = req.params;

    const events = await Event.find({ category })
      .populate('attendees', 'firstName lastName email')
      .sort({ date: 1 });

    res.status(200).json({
      success: true,
      count: events.length,
      data: events
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching events',
      error: error.message
    });
  }
};
