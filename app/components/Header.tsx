'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, ShoppingBag, User, Search, Home, Palette } from 'lucide-react';

interface HeaderProps {
  onDesignPanelOpen?: () => void;
  onCartOpen?: () => void;
  cartItemCount?: number;
}

export default function Header({ onDesignPanelOpen, onCartOpen, cartItemCount = 0 }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    
    if (latest > previous && latest > 150) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
    
    setIsScrolled(latest > 50);
  });

  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/products', label: 'Products', icon: ShoppingBag },
    { href: '/about', label: 'About', icon: User },
    { href: '/contact', label: 'Contact', icon: Search },
  ];

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: 0 }}
      animate={{ y: isHidden ? -100 : 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {/* Animated background gradient */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-purple-500/30 via-pink-500/30 to-blue-500/30 bg-[length:200%_100%]"
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      
      {/* Glass morphism effect */}
      <motion.div 
        className={`relative border-b border-white/30 dark:border-white/10 shadow-lg transition-all duration-300 ${
          isScrolled 
            ? 'backdrop-blur-2xl bg-white/30 dark:bg-black/30' 
            : 'backdrop-blur-xl bg-white/20 dark:bg-black/20'
        }`}
      >
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between relative">
            {/* Logo - Left */}
            <Link href="/" className="group flex-shrink-0">
              <motion.span 
                className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent inline-block"
                whileHover={{ 
                  scale: 1.1,
                  filter: 'brightness(1.2)',
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ 
                  type: 'spring',
                  stiffness: 400,
                  damping: 25,
                }}
              >
                Camisetas
              </motion.span>
            </Link>

            {/* Navigation Links - Centered */}
            <div className="hidden md:flex items-center justify-center gap-8 absolute left-1/2 transform -translate-x-1/2">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Link 
                    key={item.href}
                    href={item.href} 
                    className="relative group py-2"
                  >
                    <motion.span 
                      className="relative z-10 inline-flex items-center gap-2 text-base font-medium text-gray-800 dark:text-gray-200 transition-colors duration-300"
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ 
                        delay: index * 0.1, 
                        duration: 0.5,
                        type: 'spring',
                        stiffness: 100,
                      }}
                      whileHover={{ 
                        color: '#9333ea',
                        scale: 1.08,
                        y: -3,
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.div
                        whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className="w-4 h-4" />
                      </motion.div>
                      {item.label}
                    </motion.span>
                    <motion.span 
                      className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"
                      initial={{ width: 0, opacity: 0 }}
                      whileHover={{ 
                        width: '100%',
                        opacity: 1,
                      }}
                      transition={{ 
                        type: 'spring',
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  </Link>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 flex-shrink-0">
              {/* Design Panel Button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={onDesignPanelOpen}
                className="hidden md:flex items-center justify-center p-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 text-purple-600 dark:text-purple-400 transition-all"
                aria-label="Open Design Panel"
              >
                <Palette className="w-5 h-5" />
              </motion.button>

              {/* Shopping Cart Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onCartOpen}
                className="relative p-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 text-purple-600 dark:text-purple-400 transition-all"
                aria-label="Open Shopping Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartItemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-pink-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
                  >
                    {cartItemCount > 9 ? '9+' : cartItemCount}
                  </motion.span>
                )}
              </motion.button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-gray-800 dark:text-gray-200"
                aria-label="Toggle menu"
              >
                <motion.div
                  animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {isMobileMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </motion.div>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <motion.div
            initial={false}
            animate={{
              height: isMobileMenuOpen ? 'auto' : 0,
              opacity: isMobileMenuOpen ? 1 : 0,
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-4 py-4">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <motion.div
                      className="flex items-center gap-3 text-base font-medium text-gray-800 dark:text-gray-200 py-2"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ 
                        x: isMobileMenuOpen ? 0 : -20,
                        opacity: isMobileMenuOpen ? 1 : 0,
                      }}
                      transition={{ 
                        delay: index * 0.1,
                        type: 'spring',
                        stiffness: 200,
                        damping: 20,
                      }}
                      whileHover={{ 
                        x: 10, 
                        color: '#9333ea',
                        scale: 1.05,
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Icon className="w-5 h-5" />
                      </motion.div>
                      {item.label}
                    </motion.div>
                  </Link>
                );
              })}
              
              {/* Mobile Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <motion.button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onDesignPanelOpen?.();
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg text-purple-600 dark:text-purple-400 font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Palette className="w-4 h-4" />
                  Design
                </motion.button>
                <motion.button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onCartOpen?.();
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg text-purple-600 dark:text-purple-400 font-medium relative"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ShoppingBag className="w-4 h-4" />
                  Cart
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-pink-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                      {cartItemCount > 9 ? '9+' : cartItemCount}
                    </span>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </nav>
      </motion.div>
    </motion.header>
  );
}
