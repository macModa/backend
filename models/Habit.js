const mongoose = require('mongoose');

const habitSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    required: true,
  },
  goalPerDay: {
    type: Number,
    required: true,
    default: 1,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Habit', habitSchema);