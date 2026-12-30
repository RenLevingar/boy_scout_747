const express = require('express');
const router = express.Router();

const {
    getPhotos,
    updatePhoto,
    deletePhoto
} = require('../controllers/photoController');

const authMiddleware = require('../middleware/authMiddleware');

// Anyone can view photos
router.get('/', getPhotos);

// Only authenticated administrators can edit or delete photos
router.put('/:id', authMiddleware, updatePhoto);
router.delete('/:id', authMiddleware, deletePhoto);

module.exports = router;
