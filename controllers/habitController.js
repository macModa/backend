const Habit = require('../models/Habit');

const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find({ userId: req.user._id });
    res.send(habits);
  } catch (error) {
    res.status(500).send(error);
  }
};

const createHabit = async (req, res) => {
  try {
    const habit = new Habit({ ...req.body, userId: req.user._id });
    await habit.save();
    res.status(201).send(habit);
  } catch (error) {
    res.status(400).send(error);
  }
};

const deleteHabit = async (req, res) => {
  try {
    const habit = await Habit.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!habit) {
      return res.status(404).send();
    }
    res.send(habit);
  } catch (error) {
    res.status(500).send(error);
  }
};

module.exports = { getHabits, createHabit, deleteHabit };