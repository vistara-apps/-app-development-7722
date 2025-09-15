import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Smile, Frown, Angry, Meh, Zap } from 'lucide-react';

const predefinedEmotions = [
  { name: 'Happy', icon: Smile, color: 'from-yellow-400 to-orange-500' },
  { name: 'Calm', icon: Heart, color: 'from-blue-400 to-teal-500' },
  { name: 'Excited', icon: Zap, color: 'from-purple-400 to-pink-500' },
  { name: 'Melancholy', icon: Frown, color: 'from-indigo-400 to-purple-600' },
  { name: 'Angry', icon: Angry, color: 'from-red-400 to-red-600' },
  { name: 'Peaceful', icon: Meh, color: 'from-green-400 to-emerald-500' }
];

const EmotionInput = ({ onEmotionSelect, variant = 'text' }) => {
  const [customEmotion, setCustomEmotion] = useState('');

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (customEmotion.trim()) {
      onEmotionSelect(customEmotion.trim());
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-xl sm:text-2xl font-semibold text-white mb-2">
          How are you feeling?
        </h2>
        <p className="text-white/80 text-sm sm:text-base">
          Choose an emotion or describe your current mood
        </p>
      </div>

      {/* Predefined Emotions */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
        {predefinedEmotions.map((emotion, index) => (
          <motion.button
            key={emotion.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onEmotionSelect(emotion.name)}
            className={`emotion-card rounded-lg p-4 sm:p-6 text-center hover:scale-105 transition-all duration-200`}
          >
            <div className={`w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 rounded-full bg-gradient-to-br ${emotion.color} flex items-center justify-center`}>
              <emotion.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <span className="text-white font-medium text-sm sm:text-base">{emotion.name}</span>
          </motion.button>
        ))}
      </div>

      {/* Custom Emotion Input */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-morphism rounded-lg p-4 sm:p-6"
      >
        <h3 className="text-white font-medium mb-3">Or describe your feeling:</h3>
        <form onSubmit={handleCustomSubmit} className="space-y-3">
          <input
            type="text"
            value={customEmotion}
            onChange={(e) => setCustomEmotion(e.target.value)}
            placeholder="e.g., nostalgic, energetic, contemplative..."
            className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-all"
            maxLength={50}
          />
          <button
            type="submit"
            disabled={!customEmotion.trim()}
            className="w-full bg-gradient-to-r from-accent to-primary text-white font-semibold py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:from-accent/90 hover:to-primary/90 transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100"
          >
            Continue with "{customEmotion.trim()}"
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default EmotionInput;