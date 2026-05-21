export type Locale = "fr" | "en" | "ar";

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  parentId?: string;
  productCount?: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  origin: string;
  price: number;
  salePrice?: number;
  images: string[];
  categoryId: string;
  subcategory?: string;
  inStock: boolean;
  weight?: string;
  ingredients?: string;
  halalInfo: string;
  featured?: boolean;
  isNew?: boolean;
  isPromo?: boolean;
  reviews: Review[];
  tags?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: "PENDING" | "CONFIRMED" | "PREPARING" | "READY" | "DELIVERED" | "CANCELLED";
  deliveryMethod: "DELIVERY" | "PICKUP";
  createdAt: string;
}

export type DeliveryMethod = "DELIVERY" | "PICKUP";
