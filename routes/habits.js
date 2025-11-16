const express = require('express');
const { getHabits, createHabit, deleteHabit } = require('../controllers/habitController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getHabits);
router.post('/', auth, createHabit);
router.delete('/:id', auth, deleteHabit);

module.exports = router;