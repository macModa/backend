const express = require('express');
const { createProgress, getProgress } = require('../controllers/progressController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, createProgress);
router.get('/:date', auth, getProgress);

module.exports = router;