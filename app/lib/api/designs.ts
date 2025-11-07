/**
 * Designs API
 * Functions for interacting with T-shirt design endpoints
 */

import { apiClient } from '../api';
import type { Design, ApiResponse } from '../types';

export const designsApi = {
  /**
   * Save a design
   */
  save: async (design: Design): Promise<Design> => {
    return apiClient.post<Design>('/designs', design);
  },

  /**
   * Get all user designs
   */
  getAll: async (): Promise<Design[]> => {
    return apiClient.get<Design[]>('/designs');
  },

  /**
   * Get a design by ID
   */
  getById: async (id: string): Promise<Design> => {
    return apiClient.get<Design>(`/designs/${id}`);
  },

  /**
   * Update a design
   */
  update: async (id: string, design: Partial<Design>): Promise<Design> => {
    return apiClient.put<Design>(`/designs/${id}`, design);
  },

  /**
   * Delete a design
   */
  delete: async (id: string): Promise<void> => {
    return apiClient.delete<void>(`/designs/${id}`);
  },

  /**
   * Download design as image
   */
  download: async (id: string): Promise<Blob> => {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'}/designs/${id}/download`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('authToken') || ''}`,
        },
      }
    );
    if (!response.ok) {
      throw new Error('Failed to download design');
    }
    return response.blob();
  },
};

