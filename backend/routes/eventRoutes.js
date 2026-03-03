const express = require('express');
const router = express.Router();
const {
    createEvent,
    getEvents,
    getEvent,
    updateEvent,
    deleteEvent,
    registerForEvent,
    cancelRegistration,
    getDashboardStats,
    getEventAnalytics,
    downloadParticipants
} = require('../controllers/eventController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// @route   GET /api/events
// @desc    Get all events
// @access  Private
router.get('/', protect, getEvents);

// @route   POST /api/events/create
// @desc    Create event
// @access  Private (Admin only)
router.post('/create', protect, adminOnly, createEvent);

// @route   GET /api/events/dashboard
// @desc    Get dashboard stats
// @access  Private
router.get('/dashboard', protect, getDashboardStats);

// @route   GET /api/events/analytics
// @desc    Get event analytics
// @access  Private (Admin only)
router.get('/analytics', protect, adminOnly, getEventAnalytics);

// @route   GET /api/events/:id
// @desc    Get single event
// @access  Private
router.get('/:id', protect, getEvent);

// @route   PUT /api/events/:id
// @desc    Update event
// @access  Private (Admin only)
router.put('/:id', protect, adminOnly, updateEvent);

// @route   DELETE /api/events/:id
// @desc    Delete event
// @access  Private (Admin only)
router.delete('/:id', protect, adminOnly, deleteEvent);

// @route   POST /api/events/:id/register
// @desc    Register for event
// @access  Private
router.post('/:id/register', protect, registerForEvent);

// @route   POST /api/events/:id/cancel
// @desc    Cancel registration
// @access  Private
router.post('/:id/cancel', protect, cancelRegistration);

// @route   GET /api/events/:id/participants
// @desc    Download participant list
// @access  Private (Admin only)
router.get('/:id/participants', protect, adminOnly, downloadParticipants);

module.exports = router;