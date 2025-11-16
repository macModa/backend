const Progress = require('../models/Progress');
const Habit = require('../models/Habit');
const User = require('../models/User');

const createProgress = async (req, res) => {
  try {
    const { habitId, completed } = req.body;
    const habit = await Habit.findOne({ _id: habitId, userId: req.user._id });
    if (!habit) {
      return res.status(404).send({ error: 'Habit not found' });
    }

    const today = new Date().toISOString().split('T')[0];
    let progress = await Progress.findOne({ habitId, date: today });

    if (!progress) {
      progress = new Progress({ habitId, date: today, completed });
    } else {
      progress.completed = completed;
    }

    await progress.save();

    if (completed) {
      // Award points
      req.user.points += 10;
      // Level up every 100 points
      req.user.level = Math.floor(req.user.points / 100) + 1;
      await req.user.save();
    }

    res.send(progress);
  } catch (error) {
    res.status(400).send(error);
  }
};

const getProgress = async (req, res) => {
  try {
    const { date } = req.params;
    const habits = await Habit.find({ userId: req.user._id });
    const habitIds = habits.map(h => h._id);
    const progress = await Progress.find({ habitId: { $in: habitIds }, date });
    res.send(progress);
  } catch (error) {
    res.status(500).send(error);
  }
};

module.exports = { createProgress, getProgress };