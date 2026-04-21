import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Products API
export const getProducts = (params) => api.get('/products', { params });
export const getProduct = (id) => api.get(`/products/${id}`);
export const createProduct = (data) => api.post('/products', data);
export const updateProduct = (id, data) => api.put(`/products/${id}`, data);
export const deleteProduct = (id) => api.delete(`/products/${id}`);
export const getDashboardStats = () => api.get('/dashboard/stats');
export const getCategories = () => api.get('/categories');

// Reports API
export const generateOperationalReport = (category) =>
  api.post('/reports/operational', { category }, { responseType: 'blob' });

export const generateManagementReport = () =>
  api.post('/reports/management', {}, { responseType: 'blob' });

export default api;
