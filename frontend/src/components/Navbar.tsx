import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Sistema de Gastos</h1>
        <div className="space-x-4">
          <Link 
            to="/" 
            className={`px-3 py-2 rounded ${isActive('/') ? 'bg-blue-800' : 'hover:bg-blue-700'}`}
          >
            Dashboard
          </Link>
          <Link 
            to="/gastos" 
            className={`px-3 py-2 rounded ${isActive('/gastos') ? 'bg-blue-800' : 'hover:bg-blue-700'}`}
          >
            Gastos
          </Link>
          <Link 
            to="/categorias" 
            className={`px-3 py-2 rounded ${isActive('/categorias') ? 'bg-blue-800' : 'hover:bg-blue-700'}`}
          >
            Categorías
          </Link>
          <Link 
            to="/deudas" 
            className={`px-3 py-2 rounded ${isActive('/deudas') ? 'bg-blue-800' : 'hover:bg-blue-700'}`}
          >
            Deudas Fijas
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
