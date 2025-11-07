/**
 * Cart API
 * Functions for interacting with shopping cart endpoints
 */

import { apiClient } from '../api';
import type { CartItem, CartResponse, ApiResponse } from '../types';

export interface AddToCartRequest {
  tshirtId: string;
  color: string;
  size: string;
  quantity: number;
}

export interface UpdateCartItemRequest {
  quantity: number;
}

export const cartApi = {
  /**
   * Get current cart
   */
  getCart: async (): Promise<CartResponse> => {
    return apiClient.get<CartResponse>('/cart');
  },

  /**
   * Add item to cart
   */
  addToCart: async (item: AddToCartRequest): Promise<CartItem> => {
    return apiClient.post<CartItem>('/cart/items', item);
  },

  /**
   * Update cart item quantity
   */
  updateItem: async (itemId: string, data: UpdateCartItemRequest): Promise<CartItem> => {
    return apiClient.patch<CartItem>(`/cart/items/${itemId}`, data);
  },

  /**
   * Remove item from cart
   */
  removeItem: async (itemId: string): Promise<void> => {
    return apiClient.delete<void>(`/cart/items/${itemId}`);
  },

  /**
   * Clear entire cart
   */
  clearCart: async (): Promise<void> => {
    return apiClient.delete<void>('/cart');
  },

  /**
   * Get cart item count
   */
  getItemCount: async (): Promise<{ count: number }> => {
    return apiClient.get<{ count: number }>('/cart/count');
  },
};

