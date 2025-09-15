import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Palette, Award, ChevronUp, ChevronDown } from 'lucide-react';
import { useAccount } from 'wagmi';

const UserProfile = () => {
  const { address, isConnected } = useAccount();
  const [isExpanded, setIsExpanded] = useState(false);
  const [userStats, setUserStats] = useState({
    artworksCreated: 0,
    nftsMinted: 0,
    emotionsUsed: [],
    joinDate: new Date().toISOString()
  });

  // Simulate user stats (in real app, this would come from backend)
  useEffect(() => {
    if (isConnected && address) {
      // Mock user stats based on wallet connection
      setUserStats({
        artworksCreated: Math.floor(Math.random() * 10) + 1,
        nftsMinted: Math.floor(Math.random() * 5),
        emotionsUsed: ['Happy', 'Calm', 'Excited'],
        joinDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
      });
    }
  }, [isConnected, address]);

  if (!isConnected) {
    return null;
  }

  const formatAddress = (addr) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40">
      <motion.div
        initial={false}
        animate={{ y: isExpanded ? 0 : 180 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="bg-white/10 backdrop-blur-md border-t border-white/20 rounded-t-xl"
      >
        {/* Toggle Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full p-4 flex items-center justify-center text-white hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center space-x-2">
            <User className="w-5 h-5" />
            <span className="font-medium">{formatAddress(address)}</span>
            {isExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronUp className="w-4 h-4" />
            )}
          </div>
        </button>

        {/* Expanded Content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="px-4 pb-6"
            >
              <div className="max-w-xl mx-auto">
                {/* User Stats */}
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 rounded-full bg-purple-500/20">
                      <Palette className="w-6 h-6 text-purple-300" />
                    </div>
                    <div className="text-white font-semibold text-lg">{userStats.artworksCreated}</div>
                    <div className="text-white/60 text-xs">Artworks</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 rounded-full bg-yellow-500/20">
                      <Award className="w-6 h-6 text-yellow-300" />
                    </div>
                    <div className="text-white font-semibold text-lg">{userStats.nftsMinted}</div>
                    <div className="text-white/60 text-xs">NFTs Minted</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 rounded-full bg-pink-500/20">
                      <User className="w-6 h-6 text-pink-300" />
                    </div>
                    <div className="text-white font-semibold text-lg">{userStats.emotionsUsed.length}</div>
                    <div className="text-white/60 text-xs">Emotions</div>
                  </div>
                </div>

                {/* Recent Emotions */}
                <div className="glass-morphism rounded-lg p-4">
                  <h4 className="text-white font-medium mb-2">Recent Emotions</h4>
                  <div className="flex flex-wrap gap-2">
                    {userStats.emotionsUsed.map((emotion, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-white/10 rounded-full text-white/80 text-sm"
                      >
                        {emotion}
                      </span>
                    ))}
                    {userStats.emotionsUsed.length === 0 && (
                      <span className="text-white/60 text-sm italic">
                        No emotions recorded yet
                      </span>
                    )}
                  </div>
                </div>

                {/* Member Since */}
                <div className="text-center mt-4">
                  <span className="text-white/60 text-sm">
                    Member since {new Date(userStats.joinDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default UserProfile;