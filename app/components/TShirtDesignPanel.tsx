'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Palette, Type, Download, RotateCcw, Shirt } from 'lucide-react';

interface DesignPanelProps {
  isOpen: boolean;
  onClose: () => void;
  tshirtId?: string | null;
}

export default function TShirtDesignPanel({ isOpen, onClose, tshirtId }: DesignPanelProps) {
  const [selectedColor, setSelectedColor] = useState('#000000');
  const [tshirtColor, setTshirtColor] = useState('#ffffff');
  const [text, setText] = useState('Your Design');
  const [fontSize, setFontSize] = useState(24);
  const [fontFamily, setFontFamily] = useState('Arial');
  const [textPosition, setTextPosition] = useState({ x: 50, y: 50 });

  const colors = [
    '#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff',
    '#ffff00', '#ff00ff', '#00ffff', '#ff6b6b', '#4ecdc4',
    '#45b7d1', '#f7b731', '#5f27cd', '#00d2d3', '#ff6348',
  ];

  const tshirtColors = [
    '#ffffff', '#000000', '#ff0000', '#0066cc', '#00cc66',
    '#ffff00', '#ff9900', '#cc0066', '#663399', '#333333',
  ];

  const fonts = ['Arial', 'Helvetica', 'Times New Roman', 'Courier New', 'Verdana', 'Georgia'];

  const handleDownload = async () => {
    // Download functionality would go here
    try {
      // const design = { ... }; // Current design state
      // const blob = await designsApi.download(designId);
      // Create download link
      console.log('Downloading design...');
    } catch (error) {
      console.error('Failed to download design:', error);
    }
  };

  const handleSave = async () => {
    // Save design functionality
    try {
      // const design = {
      //   tshirtId: tshirtId || '',
      //   text,
      //   fontSize,
      //   fontFamily,
      //   textColor: selectedColor,
      //   tshirtColor,
      //   textPosition,
      // };
      // await designsApi.save(design);
      console.log('Saving design...');
    } catch (error) {
      console.error('Failed to save design:', error);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-gray-900 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Shirt className="w-6 h-6 text-purple-600" />
                </motion.div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
                  Design Panel
                </h2>
              </div>
              <motion.button
                whileHover={{ rotate: 90, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </motion.button>
            </div>

            {/* T-Shirt Preview */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">
                  Preview
                </h3>
                <div className="relative bg-gray-100 dark:bg-gray-800 rounded-lg p-8 flex items-center justify-center">
                  <motion.div
                    className="relative"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {/* T-Shirt SVG */}
                    <svg
                      width="300"
                      height="350"
                      viewBox="0 0 300 350"
                      className="drop-shadow-lg"
                    >
                      {/* T-Shirt body */}
                      <path
                        d="M150 50 L80 50 L50 80 L50 200 L80 230 L150 230 L220 230 L250 200 L250 80 L220 50 L150 50 Z"
                        fill={tshirtColor}
                        stroke="#333"
                        strokeWidth="2"
                      />
                      {/* Text on T-Shirt */}
                      <text
                        x={textPosition.x}
                        y={textPosition.y}
                        fontSize={fontSize}
                        fontFamily={fontFamily}
                        fill={selectedColor}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        {text}
                      </text>
                    </svg>
                  </motion.div>
                </div>
              </div>

              {/* Text Input */}
              <div className="mb-6">
                <label className="flex items-center gap-2 mb-2 text-gray-700 dark:text-gray-300">
                  <Type className="w-4 h-4" />
                  <span className="font-medium">Text</span>
                </label>
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Enter your text"
                />
              </div>

              {/* Font Size */}
              <div className="mb-6">
                <label className="flex items-center gap-2 mb-2 text-gray-700 dark:text-gray-300">
                  <span className="font-medium">Font Size: {fontSize}px</span>
                </label>
                <input
                  type="range"
                  min="12"
                  max="48"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-600"
                />
              </div>

              {/* Font Family */}
              <div className="mb-6">
                <label className="flex items-center gap-2 mb-2 text-gray-700 dark:text-gray-300">
                  <span className="font-medium">Font Family</span>
                </label>
                <select
                  value={fontFamily}
                  onChange={(e) => setFontFamily(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {fonts.map((font) => (
                    <option key={font} value={font}>
                      {font}
                    </option>
                  ))}
                </select>
              </div>

              {/* Text Color */}
              <div className="mb-6">
                <label className="flex items-center gap-2 mb-3 text-gray-700 dark:text-gray-300">
                  <Palette className="w-4 h-4" />
                  <span className="font-medium">Text Color</span>
                </label>
                <div className="grid grid-cols-8 gap-2">
                  {colors.map((color) => (
                    <motion.button
                      key={color}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-lg border-2 ${
                        selectedColor === color
                          ? 'border-purple-600 ring-2 ring-purple-300'
                          : 'border-gray-300 dark:border-gray-600'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* T-Shirt Color */}
              <div className="mb-6">
                <label className="flex items-center gap-2 mb-3 text-gray-700 dark:text-gray-300">
                  <Shirt className="w-4 h-4" />
                  <span className="font-medium">T-Shirt Color</span>
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {tshirtColors.map((color) => (
                    <motion.button
                      key={color}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setTshirtColor(color)}
                      className={`w-12 h-12 rounded-lg border-2 ${
                        tshirtColor === color
                          ? 'border-purple-600 ring-2 ring-purple-300'
                          : 'border-gray-300 dark:border-gray-600'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Position Controls */}
              <div className="mb-6">
                <label className="flex items-center gap-2 mb-2 text-gray-700 dark:text-gray-300">
                  <span className="font-medium">Position</span>
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-400">X: {textPosition.x}%</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={textPosition.x}
                      onChange={(e) => setTextPosition({ ...textPosition, x: Number(e.target.value) })}
                      className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-600"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-400">Y: {textPosition.y}%</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={textPosition.y}
                      onChange={(e) => setTextPosition({ ...textPosition, y: Number(e.target.value) })}
                      className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-600"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="border-t border-gray-200 dark:border-gray-700 p-6">
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setText('Your Design');
                    setFontSize(24);
                    setFontFamily('Arial');
                    setSelectedColor('#000000');
                    setTshirtColor('#ffffff');
                    setTextPosition({ x: 50, y: 50 });
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDownload}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
                >
                  <Download className="w-4 h-4" />
                  Download
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

