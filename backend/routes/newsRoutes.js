const express = require('express');
const router = express.Router();

const {
    getNews,
    updateNews,
    deleteNews
} = require('../controllers/newsController');

const authMiddleware = require('../middleware/authMiddleware');

// Anyone can view news
router.get('/', getNews);

// Only authenticated administrators can edit or delete news
router.put('/:id', authMiddleware, updateNews);
router.delete('/:id', authMiddleware, deleteNews);

module.exports = router;
