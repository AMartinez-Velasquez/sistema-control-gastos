import React, { useState, useEffect } from 'react';
import { gastosApi, categoriasApi } from '../services/api';

const Gastos: React.FC = () => {
  const [gastos, setGastos] = useState<any[]>([]);
  const [categorias, setCategorias] = useState<any[]>([]);
  const [nuevoGasto, setNuevoGasto] = useState({
    monto: '',
    descripcion: '',
    categoriaId: ''
  });

  useEffect(() => {
    cargarGastos();
    cargarCategorias();
  }, []);

  const cargarGastos = async () => {
    try {
      const response = await gastosApi.getGastos();
      setGastos(response.data);
    } catch (error) {
      console.error('Error al cargar gastos:', error);
    }
  };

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
      await gastosApi.createGasto({
        ...nuevoGasto,
        monto: parseFloat(nuevoGasto.monto),
        categoriaId: parseInt(nuevoGasto.categoriaId)
      });
      setNuevoGasto({ monto: '', descripcion: '', categoriaId: '' });
      cargarGastos();
    } catch (error) {
      console.error('Error al crear gasto:', error);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Gestión de Gastos</h1>
      
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Agregar Nuevo Gasto</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="number"
            step="0.01"
            placeholder="Monto"
            value={nuevoGasto.monto}
            onChange={(e) => setNuevoGasto({...nuevoGasto, monto: e.target.value})}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            placeholder="Descripción"
            value={nuevoGasto.descripcion}
            onChange={(e) => setNuevoGasto({...nuevoGasto, descripcion: e.target.value})}
            className="border p-2 rounded"
            required
          />
          <select
            value={nuevoGasto.categoriaId}
            onChange={(e) => setNuevoGasto({...nuevoGasto, categoriaId: e.target.value})}
            className="border p-2 rounded"
            required
          >
            <option value="">Seleccionar categoría</option>
            {categorias.map((categoria) => (
              <option key={categoria.id} value={categoria.id}>
                {categoria.nombre}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Agregar Gasto
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Lista de Gastos</h2>
          <div className="overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-2 text-left">Fecha</th>
                  <th className="px-4 py-2 text-left">Descripción</th>
                  <th className="px-4 py-2 text-left">Categoría</th>
                  <th className="px-4 py-2 text-right">Monto</th>
                </tr>
              </thead>
              <tbody>
                {gastos.map((gasto) => (
                  <tr key={gasto.id} className="border-t">
                    <td className="px-4 py-2">
                      {new Date(gasto.fecha).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-2">{gasto.descripcion}</td>
                    <td className="px-4 py-2">{gasto.categoria.nombre}</td>
                    <td className="px-4 py-2 text-right font-semibold">
                      ${gasto.monto}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gastos;
