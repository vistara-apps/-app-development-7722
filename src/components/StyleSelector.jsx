import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const artStyles = [
  {
    name: 'Vibrant Abstract',
    description: 'Bold colors and dynamic shapes',
    preview: 'linear-gradient(135deg, #ff6b6b, #4ecdc4, #45b7d1)',
    example: 'Swirling colors and energetic forms'
  },
  {
    name: 'Minimalist Sketch',
    description: 'Clean lines and simple forms',
    preview: 'linear-gradient(135deg, #f8f9fa, #e9ecef, #6c757d)',
    example: 'Elegant simplicity with meaningful details'
  },
  {
    name: 'Surreal Dreamscape',
    description: 'Imaginative and otherworldly',
    preview: 'linear-gradient(135deg, #667eea, #764ba2, #f093fb)',
    example: 'Fantasy elements and impossible scenes'
  },
  {
    name: 'Digital Glitch',
    description: 'Tech-inspired with digital artifacts',
    preview: 'linear-gradient(135deg, #00f5ff, #ff00ff, #ffff00)',
    example: 'Cyberpunk aesthetics and data visualization'
  }
];

const StyleSelector = ({ emotion, onStyleSelect, onBack, variant = 'grid' }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center text-white/80 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </button>
      </div>

      <div className="text-center mb-8">
        <h2 className="text-xl sm:text-2xl font-semibold text-white mb-2">
          Choose Your Art Style
        </h2>
        <p className="text-white/80 text-sm sm:text-base">
          How would you like to express "<strong>{emotion}</strong>"?
        </p>
      </div>

      {/* Style Options */}
      <div className={variant === 'carousel' ? 'flex overflow-x-auto space-x-4 pb-4' : 'space-y-4'}>
        {artStyles.map((style, index) => (
          <motion.button
            key={style.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onStyleSelect(style.name)}
            className={`emotion-card rounded-lg p-4 sm:p-6 text-left hover:scale-105 transition-all duration-200 w-full ${
              variant === 'carousel' ? 'min-w-[280px]' : ''
            }`}
          >
            {/* Style Preview */}
            <div 
              className="w-full h-20 sm:h-24 rounded-lg mb-4"
              style={{ background: style.preview }}
            ></div>
            
            {/* Style Info */}
            <h3 className="text-white font-semibold text-base sm:text-lg mb-2">
              {style.name}
            </h3>
            <p className="text-white/70 text-sm mb-3">
              {style.description}
            </p>
            <p className="text-white/60 text-xs italic">
              {style.example}
            </p>
          </motion.button>
        ))}
      </div>

      {/* Style Preview Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="glass-morphism rounded-lg p-4 text-center"
      >
        <p className="text-white/80 text-sm">
          💡 Each style will interpret your emotion "<strong>{emotion}</strong>" in a unique way
        </p>
      </motion.div>
    </div>
  );
};

export default StyleSelector;