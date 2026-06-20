const Task = require("../models/Task");

exports.addTask = async (req, res) => {
  try {
    const task = await Task.create({
      ...req.body,
      userId: req.user.id
    });
    res.json(task);
  } catch (err) {
    res.status(500).json({ msg: "Server Error", error: err.message });
  }
};

exports.getTask = async (req, res) => {
  try {
    const data = await Task.find({ userId: req.user.id });
    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: "Server Error", error: err.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user.id });
    if (!task) {
      return res.status(404).json({ msg: "Task not found or not authorized" });
    }
    await Task.findByIdAndDelete(req.params.id);
    res.json({ msg: "deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Server Error", error: err.message });
  }
};