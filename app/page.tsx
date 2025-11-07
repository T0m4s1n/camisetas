'use client';

import { useState } from "react";
import Header from "./components/Header";
import TShirtDesignPanel from "./components/TShirtDesignPanel";
import ShoppingCart from "./components/ShoppingCart";
import PaymentScreen from "./components/PaymentScreen";
import TShirtShowcase from "./components/TShirtShowcase";
import { useCart } from "./hooks/useCart";
import type { TShirt } from "./lib/types";

export default function Home() {
  const [isDesignPanelOpen, setIsDesignPanelOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [selectedTshirtId, setSelectedTshirtId] = useState<string | null>(null);
  const { itemCount, addToCart, refreshCart } = useCart();

  const handleAddToCart = async (tshirt: TShirt, color: string, size: string) => {
    try {
      const success = await addToCart({
        tshirtId: tshirt.id,
        color,
        size,
        quantity: 1,
      });

      if (success) {
        // Show success message or notification
        console.log('Item added to cart successfully');
        // Optionally open cart
        // setIsCartOpen(true);
      }
    } catch (error) {
      console.error('Failed to add to cart:', error);
      // Show error message to user
    }
  };

  const handleDesign = (tshirtId: string) => {
    setSelectedTshirtId(tshirtId);
    setIsDesignPanelOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50/30 to-pink-50/30 dark:from-gray-900 dark:via-purple-900/20 dark:to-pink-900/20">
      <Header 
        onDesignPanelOpen={() => setIsDesignPanelOpen(true)}
        onCartOpen={() => setIsCartOpen(true)}
        cartItemCount={itemCount}
      />
      
      <TShirtDesignPanel 
        isOpen={isDesignPanelOpen}
        onClose={() => {
          setIsDesignPanelOpen(false);
          setSelectedTshirtId(null);
        }}
        tshirtId={selectedTshirtId}
      />
      
      <ShoppingCart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsPaymentOpen(true);
        }}
      />
      
      <PaymentScreen
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        onSuccess={() => {
          setIsPaymentOpen(false);
          refreshCart();
        }}
      />
      
      <main className="pt-24 pb-12">
        <TShirtShowcase 
          onAddToCart={handleAddToCart}
          onDesign={handleDesign}
        />
      </main>
    </div>
  );
}
