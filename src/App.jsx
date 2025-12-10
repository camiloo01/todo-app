// src/App.jsx
import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Todos from './pages/Todos';
import Registro from './pages/Registro';

export default function App() {
  return (
    <div>
      <nav style={{padding: '1rem', borderBottom: '1px solid #ddd'}}>
        <Link to="/" style={{marginRight: 12}}>Home</Link>
        <Link to="/todos" style={{marginRight: 12}}>Todos</Link>
        <Link to="/registro">Registro</Link>
      </nav>

      <main style={{padding: '1rem'}}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/todos" element={<Todos />} />
          <Route path="/registro" element={<Registro />} />
        </Routes>
      </main>
    </div>
  );
}
