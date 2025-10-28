import React, { useState, useEffect } from 'react';
import { deudasFijasApi } from '../services/api';

const DeudasFijas: React.FC = () => {
  const [deudas, setDeudas] = useState<any[]>([]);
  const [nuevaDeuda, setNuevaDeuda] = useState({
    nombre: '',
    monto: '',
    fechaVencimiento: ''
  });

  useEffect(() => {
    cargarDeudas();
  }, []);

  const cargarDeudas = async () => {
    try {
      const response = await deudasFijasApi.getDeudasFijas();
      setDeudas(response.data);
    } catch (error) {
      console.error('Error al cargar deudas:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await deudasFijasApi.createDeudaFija({
        ...nuevaDeuda,
        monto: parseFloat(nuevaDeuda.monto),
        fechaVencimiento: parseInt(nuevaDeuda.fechaVencimiento)
      });
      setNuevaDeuda({ nombre: '', monto: '', fechaVencimiento: '' });
      cargarDeudas();
    } catch (error) {
      console.error('Error al crear deuda:', error);
    }
  };

  const handleToggle = async (id: number) => {
    try {
      await deudasFijasApi.toggleDeuda(id);
      cargarDeudas();
    } catch (error) {
      console.error('Error al cambiar estado de deuda:', error);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Gestión de Deudas Fijas</h1>
      
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Agregar Nueva Deuda Fija</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Nombre de la deuda"
            value={nuevaDeuda.nombre}
            onChange={(e) => setNuevaDeuda({...nuevaDeuda, nombre: e.target.value})}
            className="border p-2 rounded"
            required
          />
          <input
            type="number"
            step="0.01"
            placeholder="Monto"
            value={nuevaDeuda.monto}
            onChange={(e) => setNuevaDeuda({...nuevaDeuda, monto: e.target.value})}
            className="border p-2 rounded"
            required
          />
          <input
            type="number"
            min="1"
            max="31"
            placeholder="Día de vencimiento"
            value={nuevaDeuda.fechaVencimiento}
            onChange={(e) => setNuevaDeuda({...nuevaDeuda, fechaVencimiento: e.target.value})}
            className="border p-2 rounded"
            required
          />
          <button
            type="submit"
            className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
          >
            Agregar Deuda
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Lista de Deudas Fijas</h2>
          <div className="overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-2 text-left">Nombre</th>
                  <th className="px-4 py-2 text-right">Monto</th>
                  <th className="px-4 py-2 text-center">Día Vencimiento</th>
                  <th className="px-4 py-2 text-center">Estado</th>
                  <th className="px-4 py-2 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {deudas.map((deuda) => (
                  <tr key={deuda.id} className="border-t">
                    <td className="px-4 py-2">{deuda.nombre}</td>
                    <td className="px-4 py-2 text-right font-semibold">
                      ${deuda.monto}
                    </td>
                    <td className="px-4 py-2 text-center">{deuda.fechaVencimiento}</td>
                    <td className="px-4 py-2 text-center">
                      <span className={`px-2 py-1 rounded text-sm ${
                        deuda.activa 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {deuda.activa ? 'Activa' : 'Inactiva'}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-center">
                      <button
                        onClick={() => handleToggle(deuda.id)}
                        className={`px-3 py-1 rounded text-sm ${
                          deuda.activa
                            ? 'bg-red-500 hover:bg-red-600 text-white'
                            : 'bg-green-500 hover:bg-green-600 text-white'
                        }`}
                      >
                        {deuda.activa ? 'Desactivar' : 'Activar'}
                      </button>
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

export default DeudasFijas;
