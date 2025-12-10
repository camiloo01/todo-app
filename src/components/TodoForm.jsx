// src/components/TodoForm.jsx
import React, { useState } from 'react';

export default function TodoForm({ onSuccess }) {
  const [title, setTitle] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const validate = () => {
    if (!title.trim()) {
      setError('El título es obligatorio');
      return false;
    }
    if (title.trim().length < 3) {
      setError('El título debe tener al menos 3 caracteres');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    try {
      const created = await onSuccess({ title: title.trim() });
      console.log("Formulario: creado", created);
      setTitle('');
    } catch (err) {
      console.error(err);
      setError("Error creando el todo");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display:'flex', gap:8, alignItems:'center' }}>
      <input
        type="text"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Nuevo todo..."
        aria-label="title"
      />
      <button type="submit" disabled={submitting}>
        {submitting ? 'Guardando...' : 'Agregar'}
      </button>
      {error && <div style={{color:'red', marginLeft:8}}>{error}</div>}
    </form>
  );
}
