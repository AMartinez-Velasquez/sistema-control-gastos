import axios from 'axios';

const API_URL = 'http://localhost:3001';

const api = axios.create({
  baseURL: API_URL,
});

export const gastosApi = {
  getGastos: (mes?: string, año?: string) => 
    api.get(`/gastos?${mes ? `mes=${mes}` : ''}${año ? `&año=${año}` : ''}`),
  createGasto: (data: any) => api.post('/gastos', data),
  getReporte: (mes?: string, año?: string) => 
    api.get(`/gastos/reporte?${mes ? `mes=${mes}` : ''}${año ? `&año=${año}` : ''}`),
};

export const categoriasApi = {
  getCategorias: () => api.get('/categorias'),
  createCategoria: (data: any) => api.post('/categorias', data),
};

export const deudasFijasApi = {
  getDeudasFijas: () => api.get('/deudas-fijas'),
  createDeudaFija: (data: any) => api.post('/deudas-fijas', data),
  toggleDeuda: (id: number) => api.patch(`/deudas-fijas/${id}/toggle`),
};
