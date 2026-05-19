import axios from 'axios';
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';
const api = axios.create({ baseURL: BASE });
export const getInventory = () => api.get('/inventory').then(r => r.data);
export const getInventoryItem = (id) => api.get(`/inventory/${id}`).then(r => r.data);
export const createInventory = (data) => api.post('/inventory', data).then(r => r.data);
export const updateInventory = (id, data) => api.put(`/inventory/${id}`, data).then(r => r.data);
export const deleteInventory = (id) => api.delete(`/inventory/${id}`).then(r => r.data);
