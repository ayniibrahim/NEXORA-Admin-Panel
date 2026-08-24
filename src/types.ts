export type Page = 'dashboard' | 'users' | 'products' | 'orders' | 'settings';

export type UserRole = 'Admin' | 'Editor' | 'Viewer';
export type UserStatus = 'Active' | 'Inactive';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  status: UserStatus;
  dateJoined: string;
}

export type ProductStatus = 'In Stock' | 'Out of Stock' | 'Low Stock';

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: ProductStatus;
  image: string;
  description?: string;
}

export type OrderPayment = 'Success' | 'Failed' | 'Pending';
export type OrderStatus = 'Delivered' | 'Processing' | 'Shipped' | 'Cancelled';

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail?: string;
  product: string;
  amount: number;
  date: string;
  payment: OrderPayment;
  status: OrderStatus;
  shippingAddress?: string;
}

export interface StatMetric {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  comparison: string;
  iconName: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'order' | 'user' | 'system' | 'payment';
}

export interface SettingsState {
  firstName: string;
  lastName: string;
  email: string;
  bio: string;
  avatar: string;
  timezone: string;
  language: string;
  emailNotifications: boolean;
  pushNotifications: boolean;
  twoFactorEnabled: boolean;
}

export interface ToastMessage {
  id: string;
  text: string;
  type?: 'success' | 'info' | 'error';
}

