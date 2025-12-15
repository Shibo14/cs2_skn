import React from 'react';

export const SeedSVG: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 120" className={className}>
    <defs>
      <linearGradient id="seedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8B4513" />
        <stop offset="100%" stopColor="#654321" />
      </linearGradient>
      <linearGradient id="groundGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#3d2817" />
        <stop offset="100%" stopColor="#2d1f12" />
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="110" rx="45" ry="8" fill="url(#groundGrad)" />
    <g className="animate-bounce">
      <ellipse cx="50" cy="95" rx="12" ry="16" fill="url(#seedGrad)" />
      <ellipse cx="50" cy="92" rx="8" ry="10" fill="#9a6234" opacity="0.5" />
    </g>
    <circle cx="30" cy="80" r="2" fill="#ffd700" className="animate-pulse" />
    <circle cx="70" cy="85" r="1.5" fill="#ffd700" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
    <circle cx="55" cy="70" r="1" fill="#ffd700" className="animate-pulse" style={{ animationDelay: '1s' }} />
  </svg>
);

export const GrowingTreeSVG: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 140" className={className}>
    <defs>
      <linearGradient id="trunkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#5d4037" />
        <stop offset="50%" stopColor="#8d6e63" />
        <stop offset="100%" stopColor="#5d4037" />
      </linearGradient>
      <linearGradient id="leafGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#81c784" />
        <stop offset="100%" stopColor="#388e3c" />
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="130" rx="40" ry="8" fill="#3d2817" />
    <rect x="45" y="90" width="10" height="40" fill="url(#trunkGrad)" rx="2" />
    <g className="animate-pulse">
      <ellipse cx="50" cy="75" rx="25" ry="20" fill="url(#leafGrad)" />
      <ellipse cx="35" cy="80" rx="15" ry="12" fill="#66bb6a" />
      <ellipse cx="65" cy="80" rx="15" ry="12" fill="#66bb6a" />
    </g>
    <circle cx="50" cy="60" r="3" fill="#a5d6a7" className="animate-ping" opacity="0.5" />
  </svg>
);

interface FruitTreeSVGProps {
  className?: string;
  isShaking?: boolean;
}

export const FruitTreeSVG: React.FC<FruitTreeSVGProps> = ({ className, isShaking }) => (
  <svg viewBox="0 0 120 160" className={`${className} ${isShaking ? 'animate-shake' : ''}`}>
    <defs>
      <linearGradient id="trunkGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#5d4037" />
        <stop offset="50%" stopColor="#8d6e63" />
        <stop offset="100%" stopColor="#5d4037" />
      </linearGradient>
      <linearGradient id="leafGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#66bb6a" />
        <stop offset="100%" stopColor="#2e7d32" />
      </linearGradient>
      <radialGradient id="fruitGrad" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#ffeb3b" />
        <stop offset="100%" stopColor="#ffc107" />
      </radialGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <ellipse cx="60" cy="150" rx="50" ry="10" fill="#3d2817" />
    <rect x="52" y="100" width="16" height="50" fill="url(#trunkGrad2)" rx="3" />
    <path d="M52 110 L35 95" stroke="#5d4037" strokeWidth="4" strokeLinecap="round" />
    <path d="M68 110 L85 95" stroke="#5d4037" strokeWidth="4" strokeLinecap="round" />
    <ellipse cx="60" cy="65" rx="45" ry="40" fill="url(#leafGrad2)" />
    <ellipse cx="35" cy="75" rx="20" ry="18" fill="#4caf50" />
    <ellipse cx="85" cy="75" rx="20" ry="18" fill="#4caf50" />
    <ellipse cx="60" cy="45" rx="25" ry="20" fill="#81c784" />
    <g filter="url(#glow)">
      <circle cx="40" cy="55" r="8" fill="url(#fruitGrad)" className="animate-pulse" />
      <circle cx="80" cy="55" r="8" fill="url(#fruitGrad)" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
      <circle cx="55" cy="75" r="8" fill="url(#fruitGrad)" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
      <circle cx="70" cy="80" r="8" fill="url(#fruitGrad)" className="animate-pulse" style={{ animationDelay: '0.9s' }} />
      <circle cx="45" cy="85" r="8" fill="url(#fruitGrad)" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
    </g>
    <circle cx="37" cy="52" r="2" fill="white" opacity="0.6" />
    <circle cx="77" cy="52" r="2" fill="white" opacity="0.6" />
    <circle cx="52" cy="72" r="2" fill="white" opacity="0.6" />
  </svg>
);

export const FloatingCoins: React.FC<{ show: boolean }> = ({ show }) => {
  if (!show) return null;
  
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute animate-coin-fly"
          style={{
            left: `${30 + Math.random() * 40}%`,
            bottom: '40%',
            animationDelay: `${i * 100}ms`,
          }}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-600 border-2 border-yellow-400 flex items-center justify-center text-xs font-bold shadow-lg">
            $
          </div>
        </div>
      ))}
    </div>
  );
};

export const Particles: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;
  
  const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#a855f7', '#22c55e'];
  
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="absolute w-3 h-3 rounded-full animate-particle-burst"
          style={{
            left: `${40 + Math.random() * 20}%`,
            top: `${30 + Math.random() * 20}%`,
            backgroundColor: colors[i % 5],
            animationDelay: `${Math.random() * 300}ms`,
            '--tx': `${(Math.random() - 0.5) * 200}px`,
            '--ty': `${-100 - Math.random() * 100}px`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
};
