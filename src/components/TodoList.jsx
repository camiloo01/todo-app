// src/components/TodoList.jsx
import React from 'react';
import TodoItem from './TodoItem';

export default function TodoList({ todos = [], onToggle, onDelete }) {
  if (!todos.length) return <p>No hay todos aún.</p>;
  return (
    <ul style={{listStyle: 'none', padding: 0}}>
      {todos.map(todo => (
        <li key={todo.id} style={{marginBottom: 8}}>
          <TodoItem todo={todo} onToggle={onToggle} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  );
}
