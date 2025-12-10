// src/components/TodoItem.jsx
import React from 'react';

export default function TodoItem({ todo, onToggle, onDelete }) {
  const { id, title, completed } = todo;

  return (
    <div className="todo-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <input
          type="checkbox"
          checked={!!completed}
          onChange={() => onToggle(id, completed)}
        />

        <span className={`todo-title ${completed ? "completed" : ""}`}>
          {title}
        </span>
      </div>

      <button className="btn-delete" onClick={() => onDelete(id)}>
        Eliminar
      </button>
    </div>
  );
}

