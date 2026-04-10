import React from 'react';
import './TaskItem.css';

export default function TaskItem({ task, onToggleCompletion, onDeleteTask }) {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={() => onToggleCompletion(task.id)}
          aria-label={`Mark task "${task.title}" as ${
            task.completed ? 'incomplete' : 'complete'
          }`}
        />
        <div className="task-text">
          <p className="task-title">{task.title}</p>
          <span className="task-date">Added: {task.createdAt}</span>
        </div>
      </div>
      <button
        className="btn-delete"
        onClick={() => onDeleteTask(task.id)}
        title="Delete task"
        aria-label={`Delete task "${task.title}"`}
      >
        🗑️
      </button>
    </li>
  );
}
