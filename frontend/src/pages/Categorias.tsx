import React, { useState, useEffect } from 'react';
import { categoriasApi } from '../services/api';

const Categorias: React.FC = () => {
  const [categorias, setCategorias] = useState<any[]>([]);
  const [nuevaCategoria, setNuevaCategoria] = useState({
    nombre: '',
    descripcion: ''
  });

  useEffect(() => {
    cargarCategorias();
  }, []);

  const cargarCategorias = async () => {
    try {
      const response = await categoriasApi.getCategorias();
      setCategorias(response.data);
    } catch (error) {
      console.error('Error al cargar categorías:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await categoriasApi.createCategoria(nuevaCategoria);
      setNuevaCategoria({ nombre: '', descripcion: '' });
      cargarCategorias();
    } catch (error) {
      console.error('Error al crear categoría:', error);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Gestión de Categorías</h1>
      
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Agregar Nueva Categoría</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Nombre de la categoría"
            value={nuevaCategoria.nombre}
            onChange={(e) => setNuevaCategoria({...nuevaCategoria, nombre: e.target.value})}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            placeholder="Descripción (opcional)"
            value={nuevaCategoria.descripcion}
            onChange={(e) => setNuevaCategoria({...nuevaCategoria, descripcion: e.target.value})}
            className="border p-2 rounded"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Agregar Categoría
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Lista de Categorías</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categorias.map((categoria) => (
              <div key={categoria.id} className="border p-4 rounded-lg">
                <h3 className="font-semibold text-lg">{categoria.nombre}</h3>
                {categoria.descripcion && (
                  <p className="text-gray-600 mt-2">{categoria.descripcion}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categorias;
