// src/pages/Registro.jsx
import React, { useState } from 'react';
import TodoForm from '../components/TodoForm';
import { createTodo } from '../api/api';

export default function Registro() {
  const [todos, setTodos] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleCreate = async (data) => {
    setSaving(true);
    setError('');

    try {
      // Enviar al backend
      const res = await createTodo({
        title: data.title,
        completed: false
      });

      const createdTodo = res.data;

      // Mostrarlo en la UI local
      setTodos(prev => [...prev, createdTodo]);

      return createdTodo; // importante para TodoForm
    } catch (err) {
      console.error(err);
      setError('Error al crear el Todo');
      throw err;
    } finally {
      setSaving(false);
    }
  };

 return (
  <div className="page-container">
    <h2>Registro - Crear Todo</h2>

    <TodoForm onSuccess={handleCreate} />

    {saving && <p className="loading-text">Guardando...</p>}
    {error && <p className="error-text">{error}</p>}

    <h3 style={{ marginTop: '1.5rem' }}>Todos creados desde aquí:</h3>

    {todos.length === 0 ? (
      <p>No hay todos aún.</p>
    ) : (
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.title}
          </li>
        ))}
      </ul>
    )}
  </div>
);

}
