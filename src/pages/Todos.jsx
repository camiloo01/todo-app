// src/pages/Todos.jsx
import React, { useEffect, useState } from 'react';
import { fetchTodos, createTodo, updateTodo, deleteTodo } from '../api/api';
import TodoList from '../components/TodoList';
import TodoForm from '../components/TodoForm';

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadTodos = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchTodos();
      setTodos(res.data);
    } catch (err) {
      setError('Error al cargar todos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(()=> {
    loadTodos();
  }, []);

  const handleCreate = async (data) => {
    setLoading(true);
    setError(null);
    try {
      const res = await createTodo({
        title: data.title,
        completed: false
      });
      // json-server devuelve el objeto creado
      setTodos(prev => [...prev, res.data]);
      return res.data;
    } catch (err) {
      setError('Error al crear todo');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (id, currentCompleted) => {
    setError(null);
    try {
      const res = await updateTodo(id, { completed: !currentCompleted });
      setTodos(prev => prev.map(t => t.id === id ? {...t, completed: res.data.completed} : t));
    } catch (err) {
      setError('Error al actualizar estado');
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    setError(null);
    try {
      await deleteTodo(id);
      setTodos(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      setError('Error al eliminar todo');
      console.error(err);
    }
  };

  return (
  <div className="page-container">
    <h2>Todos</h2>

    <section style={{ marginBottom: '1rem' }}>
      <TodoForm onSuccess={handleCreate} />
    </section>

    {loading && <p className="loading-text">Cargando...</p>}
    {error && <p className="error-text">{error}</p>}

    <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
  </div>
);

}
