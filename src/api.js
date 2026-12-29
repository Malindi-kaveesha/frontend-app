import axios from 'axios';

// IMPORTANT: Every frontend request MUST go through the Spring Cloud API Gateway (never direct to :8081/:8082/:8083).
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080').replace(/\/+$/, '');

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000,
});

export const gatewayApi = {
  health: () => api.get('/actuator/health').then((r) => r.data),
};

export const GATEWAY_ROUTES = {
  reports: '/api/reports/** → lb://shipment-service',
  shipments: '/api/shipments/** → lb://shipment-service',
  containers: '/api/containers/** → lb://shipment-service',
  rates: '/api/rates/** → lb://shipment-service',
  bookings: '/api/bookings/** → lb://booking-service',
  customers: '/api/customers/** → lb://booking-service',
  users: '/api/users/** → lb://booking-service',
  documents: '/api/documents/** → lb://document-service',
};

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('freight_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  login: (data) => api.post('/api/auth/login', data).then((r) => r.data),
  register: (data) => api.post('/api/auth/register', data).then((r) => r.data),
};

export const userApi = {
  list: () => api.get('/api/users').then((r) => r.data),
  updateRole: (id, role) => api.patch(`/api/users/${id}/role`, { role }).then((r) => r.data),
  remove: (id) => api.delete(`/api/users/${id}`),
};

export const customerApi = {
  list: () => api.get('/api/customers').then((r) => r.data),
  create: (data) => api.post('/api/customers', data).then((r) => r.data),
  update: (id, data) => api.put(`/api/customers/${id}`, data).then((r) => r.data),
  remove: (id) => api.delete(`/api/customers/${id}`),
};

export const bookingApi = {
  list: () => api.get('/api/bookings').then((r) => r.data),
  create: (data) => api.post('/api/bookings', data).then((r) => r.data),
  update: (id, data) => api.put(`/api/bookings/${id}`, data).then((r) => r.data),
  remove: (id) => api.delete(`/api/bookings/${id}`),
};

export const shipmentApi = {
  list: () => api.get('/api/shipments').then((r) => r.data),
  create: (data) => api.post('/api/shipments', data).then((r) => r.data),
  update: (id, data) => api.put(`/api/shipments/${id}`, data).then((r) => r.data),
  remove: (id) => api.delete(`/api/shipments/${id}`),
};

export const containerApi = {
  list: () => api.get('/api/containers').then((r) => r.data),
  create: (data) => api.post('/api/containers', data).then((r) => r.data),
  update: (id, data) => api.put(`/api/containers/${id}`, data).then((r) => r.data),
  remove: (id) => api.delete(`/api/containers/${id}`),
};

export const rateApi = {
  list: () => api.get('/api/rates').then((r) => r.data),
  create: (data) => api.post('/api/rates', data).then((r) => r.data),
  update: (id, data) => api.put(`/api/rates/${id}`, data).then((r) => r.data),
  remove: (id) => api.delete(`/api/rates/${id}`),
};

export const reportApi = {
  summary: () => api.get('/api/reports/summary').then((r) => r.data),
};

export const documentApi = {
  list: () => api.get('/api/documents').then((r) => r.data),
  upload: (formData) =>
    api.post('/api/documents', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then((r) => r.data),
  downloadUrl: (id) => `${API_BASE_URL}/api/documents/${id}/download`,
  remove: (id) => api.delete(`/api/documents/${id}`),
};

export { API_BASE_URL };
