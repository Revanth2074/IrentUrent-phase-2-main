import React from 'react';

export default function Logo({ size = "normal", showText = true, className = "" }) {
  // Ultra-crisp vector emblem of Image 3 building cluster
  return (
    <div className={`flex items-center gap-3 group cursor-pointer ${className}`}>
      {/* Logo Emblem SVG matching Image 3 artwork */}
      <div className="relative flex items-center justify-center shrink-0">
        <svg 
          viewBox="0 0 120 100" 
          className={size === "large" ? "w-14 h-12" : "w-10 h-8 sm:w-11 sm:h-9"} 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Tower 1 (Far Left - Slanted Gold Bars) */}
          <path d="M 12 43 L 28 35 L 28 85 L 12 85 Z" fill="url(#gold-grad-logo)" />
          <path d="M 16 47 L 20 45 L 20 81 L 16 81 Z" fill="#090D12" opacity="0.9" />
          <path d="M 22 44 L 25 42.5 L 25 81 L 22 81 Z" fill="#090D12" opacity="0.9" />

          {/* Tower 2 (Main Center Left - Gold Pillar & Slant) */}
          <path d="M 33 29 L 55 15 L 55 85 L 33 85 Z" fill="url(#gold-grad-logo)" />
          <path d="M 40 33 L 44 31 L 44 80 L 40 80 Z" fill="#090D12" opacity="0.9" />

          {/* Tower 3 (Main Center Right - Cream Slanted Facade) */}
          <path d="M 57 15 L 79 26 L 79 85 L 57 85 Z" fill="url(#cream-grad-logo)" />
          {/* Interior Window Cutouts for Center Right Tower */}
          <path d="M 62 27 L 74 33 L 74 42 L 62 36 Z" fill="#090D12" opacity="0.9" />
          <path d="M 62 42 L 74 48 L 74 57 L 62 51 Z" fill="#090D12" opacity="0.9" />

          {/* Tower 4 (Far Right - Cream Grid Tower) */}
          <path d="M 83 40 L 98 47 L 98 85 L 83 85 Z" fill="url(#cream-grad-logo)" />
          <path d="M 87 49 L 94 52.5 L 94 58 L 87 54.5 Z" fill="#090D12" opacity="0.9" />
          <path d="M 87 61 L 94 64.5 L 94 70 L 87 66.5 Z" fill="#090D12" opacity="0.9" />

          {/* Gradients matching Image 3 artwork */}
          <defs>
            <linearGradient id="gold-grad-logo" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E6C875" />
              <stop offset="50%" stopColor="#C5A059" />
              <stop offset="100%" stopColor="#9A7734" />
            </linearGradient>
            <linearGradient id="cream-grad-logo" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5F2EB" />
              <stop offset="100%" stopColor="#D9D2C3" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand Name Text */}
      {showText && (
        <div className="flex flex-col">
          <span className="text-lg sm:text-xl font-cinzel font-bold text-white tracking-[0.2em] group-hover:text-[#C5A059] transition-colors leading-none mb-1">
            IRENTURENT
          </span>
          <span className="text-[8.5px] font-mono tracking-[0.28em] uppercase text-[#C5A059] leading-none">
            PREMIUM REAL ESTATE
          </span>
        </div>
      )}
    </div>
  );
}
