import React, { useState } from 'react';
import TaskCard from './TaskCard';
import './TaskList.css';

function TaskList({ tasks, onUpdate, onDelete, filters }) {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter and sort tasks
  let filteredTasks = [...tasks];

  // Apply status filter
  if (filters.status) {
    filteredTasks = filteredTasks.filter((task) => task.status === filters.status);
  }

  // Apply search
  if (searchQuery.trim()) {
    filteredTasks = filteredTasks.filter((task) =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Apply sort
  if (filters.sortBy === 'dueDate') {
    filteredTasks.sort((a, b) => {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    });
  } else {
    filteredTasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  return (
    <div className="task-list-container">
      <div className="task-list-header">
        <h2>Your Tasks</h2>
        <p className="task-count">Total: {filteredTasks.length} task(s)</p>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Search tasks by title..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <p className="empty-icon">📭</p>
          <p className="empty-text">
            {searchQuery ? 'No tasks match your search' : 'No tasks yet. Create your first task!'}
          </p>
        </div>
      ) : (
        <div className="tasks-grid">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskList;
