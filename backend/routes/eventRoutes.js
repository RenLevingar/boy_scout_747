
const express = require('express');
const router = express.Router();

const {
    getEvents,
    updateEvent,
    deleteEvent
} = require('../controllers/eventController');

const authMiddleware = require('../middleware/authMiddleware');

// Anyone can view events
router.get('/', getEvents);

// Only authenticated administrators can edit or delete events
router.put('/:id', authMiddleware, updateEvent);
router.delete('/:id', authMiddleware, deleteEvent);

module.exports = router;
