const Task = require('../models/Task');

// @route   GET /api/tasks
// @desc    Get all tasks for logged-in user
// @access  Private
const getTasks = async (req, res) => {
  try {
    const { status, sortBy } = req.query;
    let filter = { user: req.userId };

    // Filter by status
    if (status) {
      filter.status = status;
    }

    // Get tasks
    let query = Task.find(filter);

    // Sort options
    if (sortBy === 'dueDate') {
      query = query.sort({ dueDate: 1 }); // Sort by due date ascending
    } else {
      query = query.sort({ createdAt: -1 }); // Default: newest first
    }

    const tasks = await query.exec();

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ message: 'Error fetching tasks' });
  }
};

// @route   POST /api/tasks
// @desc    Create a new task
// @access  Private
const createTask = async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;

    // Validation
    if (!title || title.trim() === '') {
      return res.status(400).json({ message: 'Task title is required' });
    }

    const newTask = new Task({
      user: req.userId,
      title: title.trim(),
      description: description?.trim() || '',
      dueDate: dueDate || null,
      status: 'pending',
    });

    await newTask.save();

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: newTask,
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ message: 'Error creating task' });
  }
};

// @route   PUT /api/tasks/:id
// @desc    Update a task
// @access  Private
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status, dueDate } = req.body;

    // Find task
    let task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check if user owns the task
    if (task.user.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this task' });
    }

    // Update task fields
    if (title) task.title = title.trim();
    if (description !== undefined) task.description = description.trim();
    if (status) task.status = status;
    if (dueDate !== undefined) task.dueDate = dueDate;

    // Calculate if overdue
    if (task.dueDate && task.dueDate < new Date() && task.status === 'pending') {
      task.isOverdue = true;
    } else {
      task.isOverdue = false;
    }

    await task.save();

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: task,
    });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ message: 'Error updating task' });
  }
};

// @route   DELETE /api/tasks/:id
// @desc    Delete a task
// @access  Private
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    // Find task
    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check if user owns the task
    if (task.user.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this task' });
    }

    // Delete task
    await Task.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ message: 'Error deleting task' });
  }
};

// @route   GET /api/tasks/search
// @desc    Search tasks by title
// @access  Private
const searchTasks = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ message: 'Please provide a search query' });
    }

    const tasks = await Task.find({
      user: req.userId,
      title: { $regex: query, $options: 'i' }, // Case-insensitive search
    });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    console.error('Search tasks error:', error);
    res.status(500).json({ message: 'Error searching tasks' });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  searchTasks,
};
