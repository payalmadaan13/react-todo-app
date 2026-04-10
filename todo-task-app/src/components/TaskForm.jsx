import React, { useState } from 'react';
import './TaskForm.css';

export default function TaskForm({ onAddTask }) {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (input.trim() === '') {
      setError('Task cannot be empty');
      return;
    }

    if (input.length > 100) {
      setError('Task must be less than 100 characters');
      return;
    }

    onAddTask(input.trim());
    setInput('');
    setError('');
  };

  const handleChange = (e) => {
    setInput(e.target.value);
    if (error) setError('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <input
          type="text"
          className={`task-input ${error ? 'error' : ''}`}
          placeholder="Add a new task..."
          value={input}
          onChange={handleChange}
          maxLength="100"
        />
        <button type="submit" className="btn-add">
          <span>+</span> Add Task
        </button>
      </div>
      {error && <p className="error-message">{error}</p>}
      <p className="char-count">
        {input.length}/100 characters
      </p>
    </form>
  );
}
