'use client';

import { motion } from 'framer-motion';
import { Shirt, ShoppingBag, Palette, Heart, Loader2, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { tshirtsApi } from '../lib/api/tshirts';
import type { TShirt } from '../lib/types';

interface TShirtShowcaseProps {
  onAddToCart?: (tshirt: TShirt, color: string, size: string) => void;
  onDesign?: (tshirtId: string) => void;
}

export default function TShirtShowcase({ onAddToCart, onDesign }: TShirtShowcaseProps) {
  const [selectedTshirt, setSelectedTshirt] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<{ [key: string]: string }>({});
  const [selectedSize, setSelectedSize] = useState<{ [key: string]: string }>({});
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [tshirts, setTshirts] = useState<TShirt[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  // Load T-shirts on mount
  useEffect(() => {
    loadTShirts();
  }, []);

  const loadTShirts = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await tshirtsApi.getAll();
      // Handle both paginated and array responses
      const tshirtsArray = Array.isArray(result) ? result : result.data;
      setTshirts(tshirtsArray || []);
      setLoading(false);
    } catch (err: any) {
      console.error('Failed to load T-shirts:', err);
      setError(err);
      setTshirts([]);
      setLoading(false);
    }
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const newFavs = new Set(prev);
      if (newFavs.has(id)) {
        newFavs.delete(id);
      } else {
        newFavs.add(id);
      }
      return newFavs;
    });
  };

  const handleAddToCart = async (tshirt: TShirt) => {
    const color = selectedColor[tshirt.id] || tshirt.colors[0];
    const size = selectedSize[tshirt.id] || tshirt.sizes[0];
    
    if (onAddToCart) {
      onAddToCart(tshirt, color, size);
    }
  };

  const handleDesign = (tshirtId: string) => {
    if (onDesign) {
      onDesign(tshirtId);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-4">
          Custom T-Shirts
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Design your perfect t-shirt with our easy-to-use customization tools. Choose from a wide variety of colors and sizes.
        </p>
      </motion.div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-20">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          >
            <Loader2 className="w-8 h-8 text-purple-600" />
          </motion.div>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="flex flex-col items-center justify-center py-20">
          <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
          <p className="text-red-600 dark:text-red-400 mb-4">
            {error.message || 'Failed to load T-shirts'}
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={loadTShirts}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg"
          >
            Retry
          </motion.button>
        </div>
      )}

      {/* T-Shirt Grid */}
      {!loading && !error && tshirts && tshirts.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {tshirts.map((tshirt, index) => {
          const currentColor = selectedColor[tshirt.id] || tshirt.colors[0];
          const currentSize = selectedSize[tshirt.id] || tshirt.sizes[0];
          const isFavorite = favorites.has(tshirt.id);
          const isSelected = selectedTshirt === tshirt.id;

          return (
            <motion.div
              key={tshirt.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              {/* T-Shirt Preview */}
              <div className="relative bg-gray-100 dark:bg-gray-900 p-8 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="relative"
                >
                  <svg
                    width="200"
                    height="240"
                    viewBox="0 0 200 240"
                    className="drop-shadow-lg"
                  >
                    <path
                      d="M100 30 L60 30 L40 50 L40 130 L60 150 L100 150 L140 150 L160 130 L160 50 L140 30 L100 30 Z"
                      fill={currentColor}
                      stroke="#333"
                      strokeWidth="2"
                    />
                  </svg>
                </motion.div>

                {/* Favorite Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => toggleFavorite(tshirt.id)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isFavorite
                        ? 'fill-red-500 text-red-500'
                        : 'text-gray-600 dark:text-gray-400'
                    }`}
                  />
                </motion.button>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                  {tshirt.name}
                </h3>
                <p className="text-2xl font-bold text-purple-600 mb-4">
                  ${tshirt.price.toFixed(2)}
                </p>

                {/* Color Selector */}
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                    Color
                  </p>
                  <div className="flex gap-2">
                    {tshirt.colors.map((color) => (
                      <motion.button
                        key={color}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() =>
                          setSelectedColor({ ...selectedColor, [tshirt.id]: color })
                        }
                        className={`w-8 h-8 rounded-full border-2 ${
                          currentColor === color
                            ? 'border-purple-600 ring-2 ring-purple-300'
                            : 'border-gray-300 dark:border-gray-600'
                        }`}
                        style={{ backgroundColor: color }}
                        aria-label={`Select color ${color}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Size Selector */}
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                    Size
                  </p>
                  <div className="flex gap-2">
                    {tshirt.sizes.map((size) => (
                      <motion.button
                        key={size}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() =>
                          setSelectedSize({ ...selectedSize, [tshirt.id]: size })
                        }
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                          currentSize === size
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                        }`}
                      >
                        {size}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleDesign(tshirt.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    <Palette className="w-4 h-4" />
                    Design
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleAddToCart(tshirt)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Add to Cart
                  </motion.button>
                </div>
              </div>
            </motion.div>
          );
        })}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && tshirts && tshirts.length === 0 && (
        <div className="text-center py-20">
          <Shirt className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            No T-shirts available at the moment
          </p>
        </div>
      )}
    </div>
  );
}

