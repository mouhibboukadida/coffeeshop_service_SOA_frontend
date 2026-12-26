import api from './api';

export const getProducts = () => api.get('/produits');
export const getProductById = (id) => api.get(`/produits/${id}`);