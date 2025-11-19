import axios from 'axios';

const API_BASE_URL = 'http://localhost';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: (email, password) => 
    api.post('/auth/login', { email, password }).then(res => res.data),

  register: (userData) => 
    api.post('/auth/register', userData).then(res => res.data),

  verifyToken: (token) => 
    api.get('/auth/verify', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => res.data),
};

export const productService = {
  getProducts: () => 
    api.get('/api/products').then(res => res.data),

  createProduct: (productData) => 
    api.post('/api/products', productData).then(res => res.data),

  getProduct: (id) => 
    api.get(`/api/products/${id}`).then(res => res.data),
};

export const orderService = {
  createOrder: (orderData) => 
    api.post('/api/orders', orderData).then(res => res.data),

  getUserOrders: (userId) => 
    api.get(`/api/orders/user/${userId}`).then(res => res.data),

  getOrder: (orderId) => 
    api.get(`/api/orders/${orderId}`).then(res => res.data),

  updateOrderStatus: (orderId, status) => 
    api.put(`/api/orders/${orderId}/status`, null, {
      params: { status }
    }).then(res => res.data),
};