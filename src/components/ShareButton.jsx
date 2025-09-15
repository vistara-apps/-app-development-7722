import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Share2, MessageCircle, CheckCircle } from 'lucide-react';

const ShareButton = ({ artwork, platform = 'farcaster', variant = 'farcaster' }) => {
  const [isSharing, setIsSharing] = useState(false);
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    setIsSharing(true);
    
    try {
      // Simulate sharing process
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Generate share content
      const shareText = `I just created amazing AI art representing my "${artwork.emotion}" emotion using EmotiArt! 🎨✨ ${artwork.imageUrl}`;
      
      if (platform === 'farcaster') {
        // In a real implementation, this would integrate with Farcaster API
        // For now, we'll simulate the sharing
        console.log('Sharing to Farcaster:', shareText);
        
        // Copy to clipboard as fallback
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(shareText);
        }
      } else {
        // Generic web share
        if (navigator.share) {
          await navigator.share({
            title: 'My EmotiArt Creation',
            text: shareText,
            url: artwork.imageUrl,
          });
        } else {
          // Fallback to clipboard
          await navigator.clipboard.writeText(shareText);
        }
      }
      
      setShared(true);
      setTimeout(() => {
        setShared(false);
        setIsSharing(false);
      }, 2000);
      
    } catch (error) {
      console.error('Sharing failed:', error);
      setIsSharing(false);
    }
  };

  const getButtonContent = () => {
    if (shared) {
      return (
        <>
          <CheckCircle className="w-4 h-4 mr-2" />
          Shared!
        </>
      );
    }
    
    if (isSharing) {
      return (
        <>
          <Share2 className="w-4 h-4 mr-2 animate-pulse" />
          Sharing...
        </>
      );
    }

    switch (platform) {
      case 'farcaster':
        return (
          <>
            <MessageCircle className="w-4 h-4 mr-2" />
            Share on Farcaster
          </>
        );
      default:
        return (
          <>
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </>
        );
    }
  };

  const getButtonClasses = () => {
    const baseClasses = "w-full flex items-center justify-center font-semibold py-3 px-4 rounded-lg transition-all duration-200";
    
    if (shared) {
      return `${baseClasses} bg-gradient-to-r from-green-400 to-emerald-500 text-white`;
    }
    
    if (isSharing) {
      return `${baseClasses} bg-gradient-to-r from-blue-400 to-purple-500 text-white cursor-wait`;
    }
    
    return `${baseClasses} bg-gradient-to-r from-blue-400 to-purple-500 text-white hover:from-blue-500 hover:to-purple-600 transform hover:scale-105`;
  };

  return (
    <motion.button
      whileTap={{ scale: isSharing ? 1 : 0.95 }}
      onClick={handleShare}
      disabled={isSharing}
      className={getButtonClasses()}
    >
      {getButtonContent()}
    </motion.button>
  );
};

export default ShareButton;