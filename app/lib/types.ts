/**
 * Type definitions for API responses and requests
 */

export interface TShirt {
  id: string;
  name: string;
  price: number;
  colors: string[];
  sizes: string[];
  image?: string;
  description?: string;
  category?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CartItem {
  id: string;
  tshirtId: string;
  name: string;
  price: number;
  quantity: number;
  color: string;
  size: string;
  image?: string;
}

export interface Design {
  id?: string;
  tshirtId: string;
  text: string;
  fontSize: number;
  fontFamily: string;
  textColor: string;
  tshirtColor: string;
  textPosition: {
    x: number;
    y: number;
  };
  image?: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CartResponse {
  items: CartItem[];
  total: number;
  itemCount: number;
}

