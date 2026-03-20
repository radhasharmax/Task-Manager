import React, { useState } from 'react';
import './TaskCard.css';

function TaskCard({ task, onUpdate, onDelete }) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description,
  });

  const handleStatusChange = () => {
    onUpdate(task._id, {
      ...task,
      status: task.status === 'pending' ? 'completed' : 'pending',
    });
  };

  const handleDelete = () => {
    onDelete(task._id);
    setShowDeleteConfirm(false);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveEdit = () => {
    onUpdate(task._id, {
      ...task,
      ...editData,
    });
    setIsEditing(false);
  };

  const formatDate = (date) => {
    if (!date) return 'No due date';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const isOverdue = task.isOverdue && task.status === 'pending';

  return (
    <div className={`task-card ${task.status} ${isOverdue ? 'overdue' : ''}`}>
      {showDeleteConfirm && (
        <div className="delete-confirm">
          <p>Are you sure you want to delete this task?</p>
          <div className="confirm-buttons">
            <button
              className="btn-confirm"
              onClick={handleDelete}
            >
              Yes, Delete
            </button>
            <button
              className="btn-cancel"
              onClick={() => setShowDeleteConfirm(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {isEditing ? (
        <div className="edit-form">
          <input
            type="text"
            name="title"
            value={editData.title}
            onChange={handleEditChange}
            className="edit-input"
          />
          <textarea
            name="description"
            value={editData.description}
            onChange={handleEditChange}
            className="edit-input"
            rows="3"
          ></textarea>
          <div className="edit-buttons">
            <button className="btn-save" onClick={handleSaveEdit}>
              Save
            </button>
            <button className="btn-cancel" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="task-header">
            <input
              type="checkbox"
              checked={task.status === 'completed'}
              onChange={handleStatusChange}
              className="task-checkbox"
            />
            <div className="task-content">
              <h3 className="task-title">{task.title}</h3>
              {task.description && <p className="task-description">{task.description}</p>}
            </div>
          </div>

          <div className="task-footer">
            <div className="task-meta">
              <span className="task-date">📅 {formatDate(task.dueDate)}</span>
              <span className="task-status">
                {task.status === 'completed' ? '✅ Done' : '⏳ Pending'}
              </span>
              {isOverdue && <span className="task-overdue">⚠️ Overdue</span>}
            </div>
            <div className="task-actions">
              <button className="btn-edit" onClick={() => setIsEditing(true)}>
                Edit
              </button>
              <button className="btn-delete" onClick={() => setShowDeleteConfirm(true)}>
                Delete
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default TaskCard;
