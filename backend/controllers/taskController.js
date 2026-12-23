const Task = require('../models/Task');

exports.createTask = async (req, res, next) => {
  try {
    const { title, description, isCompleted, dueDate } = req.body;
    if (!title || title.trim() === '') {
      return res.status(400).json({ success: false, error: 'Title is required.' });
    }
    const task = await Task.create({
      user: req.user.id,
      title,
      description,
      isCompleted: isCompleted || false,
      dueDate: dueDate || null
    });
    res.status(201).json({ success: true, data: task });
  } catch (error) { next(error); }
};

exports.getTasks = async (req, res, next) => {
  try {
    const filter = { user: req.user.id };
    if (req.query.completed !== undefined) {
      filter.isCompleted = req.query.completed === 'true';
    }
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (error) { next(error); }
};

exports.getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ success: false, error: 'Task not found.' });
    res.status(200).json({ success: true, data: task });
  } catch (error) { next(error); }
};

exports.updateTask = async (req, res, next) => {
  try {
    let task = await Task.findOne({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ success: false, error: 'Task not found.' });
    task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.status(200).json({ success: true, data: task });
  } catch (error) { next(error); }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ success: false, error: 'Task not found.' });
    await task.deleteOne();
    res.status(200).json({ success: true, message: 'Task deleted successfully.', data: {} });
  } catch (error) { next(error); }
};
