import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Share2, Coins, RotateCcw, Eye } from 'lucide-react';
import MintButton from './MintButton';
import ShareButton from './ShareButton';

const ArtDisplay = ({ artwork, isGenerating, onStartOver, variant = 'generated' }) => {
  const [showFullscreen, setShowFullscreen] = useState(false);

  if (isGenerating) {
    return (
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-morphism rounded-lg p-8 sm:p-12"
        >
          <div className="space-y-6">
            {/* Loading Animation */}
            <div className="relative">
              <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto rounded-lg bg-gradient-to-br from-purple-400/20 to-pink-400/20 animate-pulse">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400/40 to-pink-400/40 rounded-lg animate-ping"></div>
              </div>
            </div>
            
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mb-2">
                Creating Your Art...
              </h2>
              <p className="text-white/80 text-sm sm:text-base">
                AI is transforming your emotions into unique digital art
              </p>
            </div>

            {/* Progress Indicator */}
            <div className="w-full bg-white/10 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-purple-400 to-pink-400 h-2 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3, ease: "easeInOut" }}
              ></motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (!artwork) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Art Display */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-morphism rounded-lg p-4 sm:p-6"
      >
        {/* Art Image */}
        <div className="relative mb-4">
          <img
            src={artwork.imageUrl}
            alt={`AI generated art representing ${artwork.emotion}`}
            className="w-full aspect-square object-cover rounded-lg shadow-card"
          />
          
          {/* NFT Badge */}
          {artwork.isNft && variant === 'nft-badge' && (
            <div className="absolute top-3 right-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              NFT
            </div>
          )}

          {/* View Fullscreen Button */}
          <button
            onClick={() => setShowFullscreen(true)}
            className="absolute bottom-3 right-3 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Art Info */}
        <div className="space-y-3">
          <div className="text-center">
            <h3 className="text-lg sm:text-xl font-semibold text-white">
              Your {artwork.style}
            </h3>
            <p className="text-white/80 text-sm">
              Expressing: <strong>{artwork.emotion}</strong>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <MintButton artwork={artwork} />
            <ShareButton artwork={artwork} platform="farcaster" />
          </div>

          {/* Secondary Actions */}
          <div className="flex justify-center space-x-4 pt-2">
            <button
              onClick={() => {
                const link = document.createElement('a');
                link.href = artwork.imageUrl;
                link.download = `emotiart-${artwork.emotion}-${Date.now()}.jpg`;
                link.click();
              }}
              className="flex items-center text-white/60 hover:text-white transition-colors text-sm"
            >
              <Download className="w-4 h-4 mr-1" />
              Download
            </button>
            
            <button
              onClick={onStartOver}
              className="flex items-center text-white/60 hover:text-white transition-colors text-sm"
            >
              <RotateCcw className="w-4 h-4 mr-1" />
              Create New
            </button>
          </div>
        </div>
      </motion.div>

      {/* Art Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-morphism rounded-lg p-4"
      >
        <h4 className="text-white font-medium mb-2">Art Details</h4>
        <div className="space-y-2 text-sm text-white/80">
          <p><strong>Created:</strong> {new Date(artwork.createdAt).toLocaleString()}</p>
          <p><strong>Prompt:</strong> {artwork.prompt}</p>
          <p><strong>Status:</strong> {artwork.isNft ? 'Minted as NFT' : 'Digital Art'}</p>
        </div>
      </motion.div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {showFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setShowFullscreen(false)}
          >
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={artwork.imageUrl}
              alt={`AI generated art representing ${artwork.emotion}`}
              className="max-w-full max-h-full object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setShowFullscreen(false)}
              className="absolute top-4 right-4 text-white/80 hover:text-white text-2xl"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ArtDisplay;