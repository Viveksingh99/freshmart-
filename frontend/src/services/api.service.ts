import api from '@/lib/api';
import type {
  ApiResponse,
  AuthResponse,
  Cart,
  Category,
  DashboardStats,
  HomeSections,
  Order,
  PaginatedResponse,
  Product,
  ProductFilters,
  User,
} from '@/types';

export const authApi = {
  register: (data: { name: string; email: string; password: string; phone?: string }) =>
    api.post<ApiResponse<AuthResponse>>('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post<ApiResponse<AuthResponse>>('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  forgotPassword: (email: string) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token: string, password: string) =>
    api.post('/auth/reset-password', { token, password }),
  changePassword: (currentPassword: string, newPassword: string) =>
    api.post('/auth/change-password', { currentPassword, newPassword }),
  verifyEmail: (token: string) => api.get(`/auth/verify-email?token=${token}`),
  getMe: () => api.get<ApiResponse<User>>('/auth/me'),
};

export const productApi = {
  list: (filters: ProductFilters) =>
    api.get<PaginatedResponse<Product>>('/products', { params: filters }),
  getBySlug: (slug: string) => api.get<ApiResponse<Product>>(`/products/slug/${slug}`),
  getById: (id: string) => api.get<ApiResponse<Product>>(`/products/${id}`),
  search: (q: string, category?: string) =>
    api.get<ApiResponse<Product[]>>('/products/search', { params: { q, category } }),
  getRelated: (id: string) => api.get<ApiResponse<Product[]>>(`/products/${id}/related`),
  getHomeSections: () => api.get<ApiResponse<HomeSections>>('/products/home'),
  addReview: (id: string, data: { rating: number; comment: string; userName: string }) =>
    api.post(`/products/${id}/reviews`, data),
  create: (data: FormData) =>
    api.post('/products', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id: string, data: FormData) =>
    api.put(`/products/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  delete: (id: string) => api.delete(`/products/${id}`),
};

export const categoryApi = {
  getAll: () => api.get<ApiResponse<Category[]>>('/categories'),
  getTree: () => api.get<ApiResponse<Category[]>>('/categories/tree'),
  getBySlug: (slug: string) => api.get<ApiResponse<Category>>(`/categories/slug/${slug}`),
  create: (data: FormData) =>
    api.post('/categories', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id: string, data: FormData) =>
    api.put(`/categories/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  delete: (id: string) => api.delete(`/categories/${id}`),
};

export const cartApi = {
  get: () => api.get<ApiResponse<Cart>>('/cart'),
  addItem: (productId: string, quantity = 1) =>
    api.post<ApiResponse<Cart>>('/cart/items', { productId, quantity }),
  updateQuantity: (itemId: string, quantity: number) =>
    api.put<ApiResponse<Cart>>(`/cart/items/${itemId}`, { quantity }),
  removeItem: (itemId: string) => api.delete<ApiResponse<Cart>>(`/cart/items/${itemId}`),
  saveForLater: (itemId: string) => api.post<ApiResponse<Cart>>(`/cart/items/${itemId}/save-for-later`),
  moveToCart: (itemId: string) => api.post<ApiResponse<Cart>>(`/cart/items/${itemId}/move-to-cart`),
  applyCoupon: (code: string) => api.post<ApiResponse<Cart>>('/cart/coupon', { code }),
  removeCoupon: () => api.delete<ApiResponse<Cart>>('/cart/coupon'),
};

export const wishlistApi = {
  get: () => api.get('/wishlist'),
  add: (productId: string) => api.post('/wishlist', { productId }),
  remove: (productId: string) => api.delete(`/wishlist/${productId}`),
  moveToCart: (productId: string) => api.post(`/wishlist/${productId}/move-to-cart`),
};

export const orderApi = {
  create: (data: Record<string, unknown>) => api.post<ApiResponse<Order>>('/orders', data),
  verifyPayment: (data: Record<string, string>) => api.post('/orders/verify-payment', data),
  getUserOrders: (page = 1) => api.get<PaginatedResponse<Order>>('/orders', { params: { page } }),
  getOrder: (orderNumber: string) => api.get<ApiResponse<Order>>(`/orders/${orderNumber}`),
  getAllOrders: (page = 1, status?: string) =>
    api.get<PaginatedResponse<Order>>('/orders/admin/all', { params: { page, status } }),
  updateStatus: (id: string, status: string, note?: string) =>
    api.patch(`/orders/admin/${id}/status`, { status, note }),
};

export const userApi = {
  updateProfile: (data: FormData) =>
    api.put('/users/profile', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  addAddress: (data: Record<string, unknown>) => api.post('/users/addresses', data),
  updateAddress: (id: string, data: Record<string, unknown>) =>
    api.put(`/users/addresses/${id}`, data),
  deleteAddress: (id: string) => api.delete(`/users/addresses/${id}`),
  getAllUsers: (page = 1) => api.get('/users', { params: { page } }),
  blockUser: (id: string, block: boolean) => api.patch(`/users/${id}/block`, { block }),
};

export const adminApi = {
  getDashboard: () => api.get<ApiResponse<DashboardStats>>('/admin/dashboard'),
};

export const couponApi = {
  validate: (code: string, orderAmount: number) =>
    api.post('/coupons/validate', { code, orderAmount }),
  getAll: () => api.get('/coupons'),
  create: (data: Record<string, unknown>) => api.post('/coupons', data),
  update: (id: string, data: Record<string, unknown>) => api.put(`/coupons/${id}`, data),
  delete: (id: string) => api.delete(`/coupons/${id}`),
};
