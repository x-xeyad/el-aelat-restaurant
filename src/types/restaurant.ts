export interface ProductPrices {
  default?: number;
  M?: number;
  L?: number;
  S?: number;
  crepe?: number;
  kaiser?: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // For simple single-priced items, or default price
  prices?: ProductPrices; // For multi-priced items from the image (M, L, S, Crepe, Kaiser)
  image: string;
  categoryId: string;
  isFeatured: boolean;
  isHidden: boolean;
}

export interface Category {
  id: string;
  name: string;
  displayOrder: number;
  isActive: boolean;
}

export type OrderStatus = 'new' | 'preparing' | 'ready' | 'delivering' | 'completed' | 'cancelled';
export type OrderType = 'dine_in' | 'takeaway' | 'delivery';

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  sizeName?: string; // e.g. "وسط (M)", "كبير (L)", "سوبر (S)", "كريب", "كايزر"
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  total: number;
  orderType: OrderType;
  status: OrderStatus;
  createdAt: string;
  items: OrderItem[];
}

export interface Review {
  id: string;
  customerName: string;
  rating: number; // 1-5
  comment: string;
  date: string;
  isApproved: boolean;
}

export interface RestaurantSettings {
  name: string;
  description: string;
  category: string;
  phone: string;
  whatsapp: string;
  address: string;
  rating: number;
  reviewsCount: number;
  openHours: string;
  plusCode: string;
  facebookUrl?: string;
  instagramUrl?: string;
  twitterUrl?: string;
  heroImageUrl?: string;
  logoUrl?: string;
}
