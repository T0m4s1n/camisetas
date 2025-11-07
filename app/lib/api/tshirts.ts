/**
 * T-Shirts API
 * Functions for interacting with T-shirt endpoints
 */

import { apiClient } from '../api';
import type { TShirt, ApiResponse, PaginatedResponse } from '../types';

export const tshirtsApi = {
  /**
   * Get all T-shirts
   */
  getAll: async (params?: {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
  }): Promise<PaginatedResponse<TShirt> | TShirt[]> => {
    if (params) {
      return apiClient.get<PaginatedResponse<TShirt>>('/tshirts', params);
    }
    return apiClient.get<TShirt[]>('/tshirts');
  },

  /**
   * Get a single T-shirt by ID
   */
  getById: async (id: string): Promise<TShirt> => {
    return apiClient.get<TShirt>(`/tshirts/${id}`);
  },

  /**
   * Create a new T-shirt (admin only)
   */
  create: async (tshirt: Omit<TShirt, 'id' | 'createdAt' | 'updatedAt'>): Promise<TShirt> => {
    return apiClient.post<TShirt>('/tshirts', tshirt);
  },

  /**
   * Update a T-shirt (admin only)
   */
  update: async (id: string, tshirt: Partial<TShirt>): Promise<TShirt> => {
    return apiClient.put<TShirt>(`/tshirts/${id}`, tshirt);
  },

  /**
   * Delete a T-shirt (admin only)
   */
  delete: async (id: string): Promise<void> => {
    return apiClient.delete<void>(`/tshirts/${id}`);
  },
};

