const Habit = require('../models/Habit');
const Progress = require('../models/Progress');

const getStats = async (req, res) => {
  try {
    const habits = await Habit.find({ userId: req.user._id });
    const totalHabits = habits.length;

    const today = new Date().toISOString().split('T')[0];
    const habitIds = habits.map(h => h._id);
    const todayProgress = await Progress.find({ habitId: { $in: habitIds }, date: today, completed: true });
    const completedToday = todayProgress.length;

    // Weekly stats: last 7 days
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekDates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekAgo);
      date.setDate(date.getDate() + i);
      weekDates.push(date.toISOString().split('T')[0]);
    }

    const weeklyProgress = await Progress.find({ habitId: { $in: habitIds }, date: { $in: weekDates }, completed: true });
    const totalPossible = habits.length * 7;
    const weeklyCompletionRate = totalPossible > 0 ? (weeklyProgress.length / totalPossible) * 100 : 0;

    res.send({
      totalHabits,
      completedToday,
      weeklyCompletionRate: Math.round(weeklyCompletionRate * 100) / 100,
      points: req.user.points,
      level: req.user.level,
    });
  } catch (error) {
    res.status(500).send(error);
  }
};

module.exports = { getStats };