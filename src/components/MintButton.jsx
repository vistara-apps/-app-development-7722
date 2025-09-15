import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Coins, Loader, CheckCircle } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const MintButton = ({ artwork, variant = 'enabled' }) => {
  const [mintingState, setMintingState] = useState('idle'); // idle, minting, success, error
  const { createSession } = usePaymentContext();

  const handleMint = async () => {
    if (artwork.isNft) return;
    
    try {
      setMintingState('minting');
      
      // Process payment
      await createSession();
      
      // Simulate NFT minting process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update artwork to NFT status (in real app, this would be handled by backend)
      artwork.isNft = true;
      artwork.mintedNftTxHash = `0x${Math.random().toString(16).substring(2)}`;
      
      setMintingState('success');
      
      // Reset to idle after showing success
      setTimeout(() => setMintingState('idle'), 3000);
      
    } catch (error) {
      console.error('Minting failed:', error);
      setMintingState('error');
      setTimeout(() => setMintingState('idle'), 3000);
    }
  };

  const getButtonContent = () => {
    switch (mintingState) {
      case 'minting':
        return (
          <>
            <Loader className="w-4 h-4 mr-2 animate-spin" />
            Minting...
          </>
        );
      case 'success':
        return (
          <>
            <CheckCircle className="w-4 h-4 mr-2" />
            Minted!
          </>
        );
      case 'error':
        return (
          <>
            <Coins className="w-4 h-4 mr-2" />
            Try Again
          </>
        );
      default:
        return artwork.isNft ? (
          <>
            <CheckCircle className="w-4 h-4 mr-2" />
            Already Minted
          </>
        ) : (
          <>
            <Coins className="w-4 h-4 mr-2" />
            Mint as NFT ($0.001)
          </>
        );
    }
  };

  const getButtonClasses = () => {
    const baseClasses = "w-full flex items-center justify-center font-semibold py-3 px-4 rounded-lg transition-all duration-200";
    
    switch (variant) {
      case 'disabled':
        return `${baseClasses} bg-gray-400 text-gray-700 cursor-not-allowed opacity-50`;
      case 'minting':
        return `${baseClasses} bg-gradient-to-r from-yellow-400 to-orange-500 text-white cursor-wait`;
      default:
        if (artwork.isNft || mintingState === 'success') {
          return `${baseClasses} bg-gradient-to-r from-green-400 to-emerald-500 text-white cursor-default`;
        }
        if (mintingState === 'error') {
          return `${baseClasses} bg-gradient-to-r from-red-400 to-red-500 text-white hover:from-red-500 hover:to-red-600 transform hover:scale-105`;
        }
        return `${baseClasses} bg-gradient-to-r from-yellow-400 to-orange-500 text-white hover:from-yellow-500 hover:to-orange-600 transform hover:scale-105`;
    }
  };

  const isDisabled = artwork.isNft || mintingState === 'minting' || mintingState === 'success';

  return (
    <motion.button
      whileTap={{ scale: isDisabled ? 1 : 0.95 }}
      onClick={handleMint}
      disabled={isDisabled}
      className={getButtonClasses()}
    >
      {getButtonContent()}
    </motion.button>
  );
};

export default MintButton;