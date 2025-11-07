/**
 * Cart Hook
 * Manages cart state and operations
 */

import { useState, useEffect, useCallback } from 'react';
import { cartApi, type AddToCartRequest } from '../lib/api/cart';
import type { CartItem, CartResponse } from '../lib/types';
import { useApi } from './useApi';

export function useCart() {
  const [cart, setCart] = useState<CartResponse | null>(null);
  const [itemCount, setItemCount] = useState(0);
  const { loading, error, execute } = useApi<CartResponse>();

  // Load cart on mount
  useEffect(() => {
    loadCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadCart = useCallback(async () => {
    try {
      const cartData = await execute(() => cartApi.getCart());
      setCart(cartData);
      setItemCount(cartData.itemCount);
    } catch (err) {
      // If cart doesn't exist or error, initialize empty cart
      console.error('Failed to load cart:', err);
      setCart({ items: [], total: 0, itemCount: 0 });
      setItemCount(0);
    }
  }, [execute]);

  const addToCart = useCallback(async (item: AddToCartRequest) => {
    try {
      await cartApi.addToCart(item);
      await loadCart(); // Reload cart to get updated data
      return true;
    } catch (err) {
      console.error('Failed to add to cart:', err);
      return false;
    }
  }, [loadCart]);

  const updateItem = useCallback(async (itemId: string, quantity: number) => {
    try {
      await cartApi.updateItem(itemId, { quantity });
      await loadCart();
      return true;
    } catch (err) {
      console.error('Failed to update cart item:', err);
      return false;
    }
  }, [loadCart]);

  const removeItem = useCallback(async (itemId: string) => {
    try {
      await cartApi.removeItem(itemId);
      await loadCart();
      return true;
    } catch (err) {
      console.error('Failed to remove cart item:', err);
      return false;
    }
  }, [loadCart]);

  const clearCart = useCallback(async () => {
    try {
      await cartApi.clearCart();
      await loadCart();
      return true;
    } catch (err) {
      console.error('Failed to clear cart:', err);
      return false;
    }
  }, [loadCart]);

  return {
    cart,
    itemCount,
    loading,
    error,
    addToCart,
    updateItem,
    removeItem,
    clearCart,
    refreshCart: loadCart,
  };
}

