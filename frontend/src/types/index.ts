export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  profileImage?: string;
  role: 'user' | 'admin';
  addresses: Address[];
  isEmailVerified: boolean;
  createdAt: string;
}

export interface Address {
  _id: string;
  label: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  subcategories?: Category[];
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  category: Category | string;
  subcategory?: Category | string;
  brand: string;
  price: number;
  discountPrice?: number;
  stock: number;
  unit: string;
  images: string[];
  rating: number;
  reviewCount: number;
  reviews?: Review[];
  isBestSeller: boolean;
  isNewArrival: boolean;
  tags?: string[];
}

export interface Review {
  _id: string;
  user: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface CartItem {
  _id: string;
  product: Product;
  quantity: number;
  price: number;
  savedForLater: boolean;
}

export interface CartSummary {
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  tax: number;
  total: number;
  itemCount: number;
}

export interface Cart {
  _id: string;
  items: CartItem[];
  savedForLater: CartItem[];
  coupon?: { code: string; discountType: string; discountValue: number };
  summary: CartSummary;
}

export interface Order {
  _id: string;
  orderNumber: string;
  user: User | string;
  items: OrderItem[];
  shippingAddress: Address;
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  tax: number;
  total: number;
  couponCode?: string;
  paymentMethod: string;
  paymentStatus: string;
  status: OrderStatus;
  statusHistory: { status: OrderStatus; timestamp: string; note?: string }[];
  trackingNumber?: string;
  createdAt: string;
}

export interface OrderItem {
  product: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  unit: string;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: Pagination;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface DashboardStats {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  recentOrders: Order[];
  salesByMonth: { _id: string; revenue: number; orders: number }[];
  ordersByStatus: { _id: string; count: number }[];
}

export interface ProductFilters {
  category?: string;
  subcategory?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  inStock?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  search?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

export interface HomeSections {
  bestSellers: Product[];
  newArrivals: Product[];
  trending: Product[];
  discounted: Product[];
}
