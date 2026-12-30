const express = require('express');
const router = express.Router();

const {
    getEagles,
    updateEagle,
    deleteEagle
} = require('../controllers/eagleController');

const authMiddleware = require('../middleware/authMiddleware');

// Anyone can view eagles
router.get('/', getEagles);

// Only authenticated administrators can edit or delete eagles
router.put('/:id', authMiddleware, updateEagle);
router.delete('/:id', authMiddleware, deleteEagle);

module.exports = router;
