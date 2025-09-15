import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const AppShell = ({ children, variant = 'default' }) => {
  const baseClasses = "min-h-screen w-full";
  const variantClasses = {
    default: "bg-gradient-to-br from-purple-600 via-blue-600 to-pink-600",
    glass: "bg-gradient-to-br from-purple-600/90 via-blue-600/90 to-pink-600/90 backdrop-blur-sm"
  };

  return (
    <div className={`${baseClasses} ${variantClasses[variant]}`}>
      {/* Wallet Connection */}
      <div className="absolute top-4 right-4 z-50">
        <ConnectButton />
      </div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/5 rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-white/5 rounded-full animate-bounce-slow"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/3 rounded-full animate-pulse-slow"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default AppShell;