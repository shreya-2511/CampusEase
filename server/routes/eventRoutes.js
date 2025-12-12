const express = require('express');
const router = express.Router();
const { 
  getAllEvents, 
  getEventById, 
  createEvent, 
  updateEvent, 
  deleteEvent,
  registerForEvent,
  unregisterFromEvent,
  getEventsByCategory
} = require('../controllers/eventController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// Protected routes (must be before public routes with parameters)
router.post('/', protect, authorize('faculty'), createEvent);
router.put('/:id', protect, authorize('faculty'), updateEvent);
router.delete('/:id', protect, authorize('faculty'), deleteEvent);

// Public routes
router.get('/', getAllEvents);
router.get('/category/:category', getEventsByCategory);
router.get('/:id', getEventById);

// Student event registration
router.post('/:eventId/register', protect, registerForEvent);
router.post('/:eventId/unregister', protect, unregisterFromEvent);

module.exports = router;
