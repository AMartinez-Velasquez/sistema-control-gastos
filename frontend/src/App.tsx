import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Gastos from './pages/Gastos';
import Categorias from './pages/Categorias';
import DeudasFijas from './pages/DeudasFijas';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/gastos" element={<Gastos />} />
          <Route path="/categorias" element={<Categorias />} />
          <Route path="/deudas" element={<DeudasFijas />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
