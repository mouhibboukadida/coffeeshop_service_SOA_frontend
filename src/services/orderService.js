import api from './api';

export const createOrder = (order) => api.post('/commandes', order);
export const updateOrder = (id, order) => api.put(`/commandes/${id}`, order);
export const getOrderById = (id) => api.get(`/commandes/${id}`);
export const getOrdersByEmail = (email) => api.get(`/commandes/client/${email}`);