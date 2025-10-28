import React, { useState, useEffect } from 'react';
import { gastosApi, deudasFijasApi } from '../services/api';

const Dashboard: React.FC = () => {
  const [reporte, setReporte] = useState<any>(null);
  const [deudas, setDeudas] = useState<any[]>([]);
  const [mes, setMes] = useState('');
  const [año, setAño] = useState('');

  useEffect(() => {
    cargarReporte();
    cargarDeudas();
  }, []);

  const cargarReporte = async () => {
    try {
      const response = await gastosApi.getReporte(mes, año);
      setReporte(response.data);
    } catch (error) {
      console.error('Error al cargar reporte:', error);
    }
  };

  const cargarDeudas = async () => {
    try {
      const response = await deudasFijasApi.getDeudasFijas();
      setDeudas(response.data.filter((d: any) => d.activa));
    } catch (error) {
      console.error('Error al cargar deudas:', error);
    }
  };

  const handleFiltrar = () => {
    cargarReporte();
  };

  const totalDeudas = deudas.reduce((sum, deuda) => sum + Number(deuda.monto), 0);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      
      <div className="mb-6 flex gap-4">
        <input
          type="number"
          placeholder="Mes (1-12)"
          value={mes}
          onChange={(e) => setMes(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="number"
          placeholder="Año"
          value={año}
          onChange={(e) => setAño(e.target.value)}
          className="border p-2 rounded"
        />
        <button
          onClick={handleFiltrar}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Filtrar
        </button>
      </div>

      {reporte && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-2">Total Gastos</h3>
            <p className="text-3xl font-bold text-red-600">${reporte.totalGastos}</p>
            <p className="text-sm text-gray-600">Período: {reporte.periodo}</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-2">Cantidad de Gastos</h3>
            <p className="text-3xl font-bold text-blue-600">{reporte.cantidadGastos}</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-2">Total Deudas Fijas</h3>
            <p className="text-3xl font-bold text-orange-600">${totalDeudas}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {reporte && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-4">Gastos por Categoría</h3>
            {Object.entries(reporte.gastosPorCategoria).map(([categoria, monto]: [string, any]) => (
              <div key={categoria} className="flex justify-between items-center mb-2">
                <span>{categoria}</span>
                <span className="font-semibold">${monto}</span>
              </div>
            ))}
          </div>
        )}
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-4">Deudas Fijas Activas</h3>
          {deudas.map((deuda) => (
            <div key={deuda.id} className="flex justify-between items-center mb-2">
              <div>
                <span className="font-medium">{deuda.nombre}</span>
                <span className="text-sm text-gray-600 ml-2">Vence día {deuda.fechaVencimiento}</span>
              </div>
              <span className="font-semibold">${deuda.monto}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
