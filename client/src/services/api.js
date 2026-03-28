import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api',
  headers: { 'Content-Type': 'application/json' },
});

// Products
export const fetchProducts = (params) => api.get('/products', { params });
export const fetchProduct = (id) => api.get(`/products/${id}`);
export const fetchCategories = () => api.get('/categories');

// Cart
export const fetchCart = () => api.get('/cart');
export const addCartItem = (product_id, quantity = 1) =>
  api.post('/cart', { product_id, quantity });
export const updateCartItem = (itemId, quantity) =>
  api.patch(`/cart/${itemId}`, { quantity });
export const removeCartItem = (itemId) => api.delete(`/cart/${itemId}`);
export const clearCart = () => api.delete('/cart');

// Orders
export const placeOrder = (shipping_address) =>
  api.post('/orders', { shipping_address });
export const fetchOrder = (id) => api.get(`/orders/${id}`);
export const fetchOrders = () => api.get('/orders');
