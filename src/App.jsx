import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AppShell from './components/AppShell';
import EmotionInput from './components/EmotionInput';
import StyleSelector from './components/StyleSelector';
import ArtDisplay from './components/ArtDisplay';
import UserProfile from './components/UserProfile';

function App() {
  const [currentEmotion, setCurrentEmotion] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [generatedArt, setGeneratedArt] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentStep, setCurrentStep] = useState('emotion'); // emotion, style, generate, art

  const handleEmotionSelect = (emotion) => {
    setCurrentEmotion(emotion);
    setCurrentStep('style');
  };

  const handleStyleSelect = (style) => {
    setSelectedStyle(style);
    setCurrentStep('generate');
  };

  const handleGenerateArt = async () => {
    setIsGenerating(true);
    setCurrentStep('art');
    
    // Simulate art generation delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Mock generated art data
    setGeneratedArt({
      id: Date.now(),
      emotion: currentEmotion,
      style: selectedStyle,
      imageUrl: `https://picsum.photos/512/512?random=${Date.now()}`,
      prompt: `A ${selectedStyle.toLowerCase()} artwork representing the emotion of ${currentEmotion}`,
      createdAt: new Date().toISOString(),
      isNft: false
    });
    
    setIsGenerating(false);
  };

  const handleStartOver = () => {
    setCurrentEmotion('');
    setSelectedStyle('');
    setGeneratedArt(null);
    setIsGenerating(false);
    setCurrentStep('emotion');
  };

  return (
    <AppShell>
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-4 sm:p-6">
          <div className="max-w-xl mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl sm:text-3xl font-bold text-white mb-2"
            >
              EmotiArt
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-white/80 text-sm sm:text-base"
            >
              Transform Your Emotions into Collectible Digital Art
            </motion.p>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-4 pb-6">
          <div className="max-w-xl mx-auto">
            <AnimatePresence mode="wait">
              {currentStep === 'emotion' && (
                <motion.div
                  key="emotion"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <EmotionInput onEmotionSelect={handleEmotionSelect} />
                </motion.div>
              )}

              {currentStep === 'style' && (
                <motion.div
                  key="style"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <StyleSelector 
                    emotion={currentEmotion} 
                    onStyleSelect={handleStyleSelect}
                    onBack={() => setCurrentStep('emotion')}
                  />
                </motion.div>
              )}

              {currentStep === 'generate' && (
                <motion.div
                  key="generate"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="text-center"
                >
                  <div className="glass-morphism rounded-lg p-6 sm:p-8 mb-6">
                    <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">
                      Ready to Create?
                    </h2>
                    <p className="text-white/80 mb-2">
                      <strong>Emotion:</strong> {currentEmotion}
                    </p>
                    <p className="text-white/80 mb-6">
                      <strong>Style:</strong> {selectedStyle}
                    </p>
                    
                    <button
                      onClick={handleGenerateArt}
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 px-6 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 transform hover:scale-105"
                    >
                      Generate My Art ✨
                    </button>
                    
                    <button
                      onClick={() => setCurrentStep('style')}
                      className="w-full mt-3 text-white/60 hover:text-white transition-colors"
                    >
                      ← Back to Style Selection
                    </button>
                  </div>
                </motion.div>
              )}

              {currentStep === 'art' && (
                <motion.div
                  key="art"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <ArtDisplay 
                    artwork={generatedArt}
                    isGenerating={isGenerating}
                    onStartOver={handleStartOver}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>

        {/* User Profile Section */}
        <UserProfile />
      </div>
    </AppShell>
  );
}

export default App;