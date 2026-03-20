const express = require('express');
const authMiddleware = require('../middleware/auth');
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  searchTasks,
} = require('../controllers/taskController');

const router = express.Router();

// All routes are protected
router.use(authMiddleware);

// @route   GET /api/tasks
// @desc    Get all tasks
// @access  Private
router.get('/', getTasks);

// @route   POST /api/tasks
// @desc    Create a new task
// @access  Private
router.post('/', createTask);

// @route   GET /api/tasks/search
// @desc    Search tasks
// @access  Private
router.get('/search', searchTasks);

// @route   PUT /api/tasks/:id
// @desc    Update a task
// @access  Private
router.put('/:id', updateTask);

// @route   DELETE /api/tasks/:id
// @desc    Delete a task
// @access  Private
router.delete('/:id', deleteTask);

module.exports = router;
