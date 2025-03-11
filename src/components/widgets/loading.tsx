'use client'

import React, { useEffect, useState } from 'react';

const Loading = () => {
  
  // Eggshell color palette - refined
  const colors = {
    primary: '#F0EAD6', // Light eggshell
    secondary: '#E6DFC8', // Slightly darker eggshell
    accent: '#D8C9A7', // Warm eggshell accent
    accent2: '#C8B695', // Deeper eggshell for contrast
    text: '#776E65', // Muted brown for text
    background: '#FFFBF0', // Very light eggshell background
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen w-full bg-opacity-90" style={{ backgroundColor: colors.background }}>
      <div className="relative w-64 h-64">
        {/* Outer spinning ring */}
        <div className="absolute inset-0 rounded-full border-8 border-t-transparent animate-spin" 
          style={{ 
            borderColor: colors.accent2,
            borderTopColor: 'transparent',
            animationDuration: '3s'
          }} 
        />
        
        {/* Middle spinning ring - opposite direction */}
        <div className="absolute inset-4 rounded-full border-8 border-b-transparent animate-spin" 
          style={{ 
            borderColor: colors.accent,
            borderBottomColor: 'transparent',
            animationDuration: '2.5s',
            animationDirection: 'reverse'
          }} 
        />
        
        {/* Inner spinning ring */}
        <div className="absolute inset-8 rounded-full border-8 border-r-transparent animate-spin" 
          style={{ 
            borderColor: colors.secondary,
            borderRightColor: 'transparent',
            animationDuration: '2s'
          }} 
        />
        
        {/* Pulsing center */}
        <div className="absolute inset-12 rounded-full bg-white shadow-lg flex items-center justify-center">
          <div className="w-24 h-24 rounded-full animate-pulse flex items-center justify-center"
            style={{ 
              backgroundColor: colors.primary,
              boxShadow: `0 0 20px ${colors.secondary}`,
              animationDuration: '1.5s'
            }}
          >
            {/* Floating particles */}
            {[...Array(12)].map((_, i) => (
              <div 
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  backgroundColor: i % 3 === 0 ? colors.accent2 : i % 2 === 0 ? colors.accent : colors.secondary,
                  left: `${50 + Math.cos(i * 30 * Math.PI / 180) * 35}%`,
                  top: `${50 + Math.sin(i * 30 * Math.PI / 180) * 35}%`,
                  opacity: 0.7,
                  animation: `float${i % 4} 3s infinite ease-in-out`,
                  animationDelay: `${i * 0.2}s`
                }}
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* Text with typewriter effect */}
      <div className="mt-8 text-xl font-light tracking-widest overflow-hidden border-r-2 whitespace-nowrap mx-auto animate-typing" 
        style={{ 
          color: colors.text,
          borderColor: colors.accent2,
          maxWidth: '18ch'
        }}
      >
        ĐANG TẢI...
      </div>
      
      {/* Animated dots */}
      <div className="flex mt-4">
        {[...Array(3)].map((_, i) => (
          <div 
            key={i}
            className="w-3 h-3 mx-1 rounded-full"
            style={{
              backgroundColor: colors.accent,
              animation: 'bounce 1.4s infinite ease-in-out',
              animationDelay: `${i * 0.2}s`
            }}
          />
        ))}
      </div>
      
      <style jsx>{`
        @keyframes typing {
          from { width: 0 }
          to { width: 18ch }
        }
        
        @keyframes blink {
          50% { border-color: transparent }
        }
        
        .animate-typing {
          animation: typing 3.5s steps(18) infinite alternate, blink .7s infinite;
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes float0 {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(10px, -10px); }
          50% { transform: translate(15px, 5px); }
          75% { transform: translate(-5px, 10px); }
        }
        
        @keyframes float1 {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(-8px, 8px); }
          50% { transform: translate(-12px, -4px); }
          75% { transform: translate(4px, -8px); }
        }
        
        @keyframes float2 {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(12px, 6px); }
          50% { transform: translate(-6px, 10px); }
          75% { transform: translate(-10px, -8px); }
        }
        
        @keyframes float3 {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(-6px, -12px); }
          50% { transform: translate(8px, -8px); }
          75% { transform: translate(10px, 6px); }
        }
      `}</style>
    </div>
  );
};

export default Loading;
