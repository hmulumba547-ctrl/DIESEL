import React from 'react';
import { motion } from 'motion/react';

export type LogoVariant = 'full' | 'compact' | 'icon-only' | 'splash' | 'badge' | 'watermark';
export type LogoSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'hero';

interface DieselLogoProps {
  variant?: LogoVariant;
  size?: LogoSize;
  className?: string;
  isLightMode?: boolean;
  animated?: boolean;
  onClick?: () => void;
}

/**
 * Official DIESEL ✖ Brand Emblem & Logo Component
 * Derived faithfully from the athletic, victorious sports identity of the reference photo:
 * - Electric Blaugrana Royal Blue (#004D98 / #185EE0)
 * - Deep Garnet / Crimson Red (#A50044 / #C8102E)
 * - Champion Trophy Gold (#FFD700 / #EDBB00 / #D4AF37)
 * - Deep Midnight Stadium Navy (#070D1E / #0B132B)
 */
export const DieselLogo: React.FC<DieselLogoProps> = ({
  variant = 'compact',
  size = 'md',
  className = '',
  isLightMode = false,
  animated = false,
  onClick
}) => {
  // Size metrics
  const sizeConfig = {
    xs: { iconSize: 24, fontSize: 'text-xs', markSize: 'text-xs', subSize: 'text-[7px]', gap: 'gap-1.5' },
    sm: { iconSize: 32, fontSize: 'text-base', markSize: 'text-base', subSize: 'text-[8px]', gap: 'gap-2' },
    md: { iconSize: 40, fontSize: 'text-xl', markSize: 'text-xl', subSize: 'text-[9px]', gap: 'gap-2.5' },
    lg: { iconSize: 52, fontSize: 'text-2xl', markSize: 'text-2xl', subSize: 'text-[11px]', gap: 'gap-3' },
    xl: { iconSize: 68, fontSize: 'text-3xl', markSize: 'text-3xl', subSize: 'text-xs', gap: 'gap-3.5' },
    hero: { iconSize: 96, fontSize: 'text-4xl sm:text-5xl', markSize: 'text-4xl sm:text-5xl', subSize: 'text-xs sm:text-sm', gap: 'gap-4' }
  }[size];

  // The Official DIESEL ✖ Vector Emblem SVG
  const renderEmblem = (dim: number) => (
    <svg
      width={dim}
      height={dim}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="flex-shrink-0 drop-shadow-[0_4px_16px_rgba(212,175,55,0.3)] select-none"
    >
      <defs>
        {/* Outer Shield Gradient */}
        <linearGradient id="shieldBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD700" />
          <stop offset="35%" stopColor="#D4AF37" />
          <stop offset="70%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>

        {/* Blaugrana Royal Blue Gradient */}
        <linearGradient id="blaugranaBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E50C8" />
          <stop offset="60%" stopColor="#004D98" />
          <stop offset="100%" stopColor="#09255E" />
        </linearGradient>

        {/* Blaugrana Crimson/Garnet Gradient */}
        <linearGradient id="garnetRedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E11D48" />
          <stop offset="50%" stopColor="#C8102E" />
          <stop offset="100%" stopColor="#7F0922" />
        </linearGradient>

        {/* 3D Gold Crossmark Gradient */}
        <linearGradient id="crossmarkGold" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#FFF2A3" />
          <stop offset="30%" stopColor="#FFD700" />
          <stop offset="70%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>

        {/* Glass reflection gloss overlay */}
        <linearGradient id="shieldGloss" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        {/* Stadium Floodlight Radial Glow */}
        <radialGradient id="stadiumGlow" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
          <stop offset="60%" stopColor="#004D98" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>

        {/* Filter for Champion 3D bevel */}
        <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000000" floodOpacity="0.7" />
          <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#FFD700" floodOpacity="0.4" />
        </filter>
      </defs>

      {/* Outer Shield / Rounded Polygon with Gold Border */}
      <rect
        x="6"
        y="6"
        width="108"
        height="108"
        rx="28"
        fill="url(#shieldBorderGrad)"
      />

      {/* Inner Shield Body */}
      <rect
        x="10"
        y="10"
        width="100"
        height="100"
        rx="24"
        fill="#070D1E"
      />

      {/* Clip path for the jersey stripes & inner artwork */}
      <g clipPath="url(#innerShieldClip)">
        <clipPath id="innerShieldClip">
          <rect x="10" y="10" width="100" height="100" rx="24" />
        </clipPath>

        {/* 1. Base Midnight Blue */}
        <rect x="10" y="10" width="100" height="100" fill="url(#blaugranaBlueGrad)" />

        {/* 2. Athletic Blaugrana Stripes (Crimson Garnet & Deep Navy) */}
        {/* Stripe 1 - Garnet */}
        <path d="M28 10L12 110H28L44 10H28Z" fill="url(#garnetRedGrad)" opacity="0.95" />
        {/* Stripe 2 - Garnet */}
        <path d="M60 10L44 110H60L76 10H60Z" fill="url(#garnetRedGrad)" opacity="0.95" />
        {/* Stripe 3 - Garnet */}
        <path d="M92 10L76 110H92L108 10H92Z" fill="url(#garnetRedGrad)" opacity="0.95" />

        {/* 3. Dynamic Stadium Light Accent Arc */}
        <circle cx="60" cy="20" r="55" fill="url(#stadiumGlow)" />

        {/* 4. Diagonal Champion Chevron Lines */}
        <path d="M10 35L110 55" stroke="#FFD700" strokeWidth="1" strokeOpacity="0.25" />
        <path d="M10 65L110 85" stroke="#FFD700" strokeWidth="1" strokeOpacity="0.2" />

        {/* 5. Central 3D Embossed "✖" Crossmark */}
        <g filter="url(#goldGlow)">
          {/* Main ✖ geometry with athletic beveled cuts */}
          <path
            d="M40 34L60 54L80 34C82 32 86 32 88 34L90 36C92 38 92 42 90 44L70 64L90 84C92 86 92 90 90 92L88 94C86 96 82 96 80 94L60 74L40 94C38 96 34 96 32 94L30 92C28 90 28 86 30 84L50 64L30 44C28 42 28 38 30 36L32 34C34 32 38 32 40 34Z"
            fill="url(#crossmarkGold)"
            stroke="#FFF2A3"
            strokeWidth="1.2"
          />
          {/* Central Highlight diamond core */}
          <path
            d="M60 56L68 64L60 72L52 64L60 56Z"
            fill="#FFFFFF"
            opacity="0.6"
          />
        </g>

        {/* 6. Gloss Overlay Highlight */}
        <path
          d="M10 10H110V50C110 50 75 75 10 55V10Z"
          fill="url(#shieldGloss)"
        />
      </g>

      {/* Outer subtle inner rim ring */}
      <rect
        x="10"
        y="10"
        width="100"
        height="100"
        rx="24"
        fill="none"
        stroke="#FFD700"
        strokeWidth="1.5"
        strokeOpacity="0.6"
      />
    </svg>
  );

  // Splash Screen Animated Version
  if (variant === 'splash') {
    return (
      <div className={`flex flex-col items-center justify-center text-center select-none ${className}`}>
        {/* Glowing Stadium Backdrop Aura */}
        <div className="relative">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: [0.8, 1.15, 1], opacity: [0, 0.9, 0.7] }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            className="absolute inset-0 -m-8 rounded-full bg-gradient-to-tr from-[#004D98]/60 via-[#A50044]/50 to-[#FFD700]/40 blur-2xl pointer-events-none"
          />

          <motion.div
            initial={{ scale: 0.7, y: 15, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10"
          >
            {renderEmblem(sizeConfig.iconSize)}
          </motion.div>
        </div>

        {/* Title and Animated Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-5 space-y-1.5 z-10"
        >
          <div className="flex items-center justify-center gap-2">
            <span className="text-3xl sm:text-4xl md:text-5xl font-black tracking-wider text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              DIESEL
            </span>
            <span className="text-3xl sm:text-4xl md:text-5xl font-black text-[#FFD700] drop-shadow-[0_0_20px_rgba(255,215,0,0.6)]">
              ✖
            </span>
          </div>

          <p className="text-xs sm:text-sm font-black tracking-[0.25em] text-[#38BDF8] uppercase drop-shadow">
            FOOTBALL INTELLIGENCE & ANALYTICS
          </p>

          <div className="flex items-center justify-center gap-2 pt-2">
            <span className="h-0.5 w-6 bg-gradient-to-r from-transparent to-[#A50044]" />
            <span className="text-[10px] font-bold text-amber-300/90 uppercase tracking-widest">
              OFFICIAL SYSTEM
            </span>
            <span className="h-0.5 w-6 bg-gradient-to-l from-transparent to-[#004D98]" />
          </div>
        </motion.div>
      </div>
    );
  }

  // Icon only
  if (variant === 'icon-only') {
    return (
      <div
        onClick={onClick}
        className={`inline-flex items-center justify-center ${onClick ? 'cursor-pointer hover:scale-105 active:scale-95 transition-transform' : ''} ${className}`}
      >
        {renderEmblem(sizeConfig.iconSize)}
      </div>
    );
  }

  // Badge Style (compact horizontal pill)
  if (variant === 'badge') {
    return (
      <div
        onClick={onClick}
        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-gradient-to-r from-[#070D1E] via-[#0F1E3D] to-[#1A1028] border border-[#FFD700]/40 shadow-lg ${onClick ? 'cursor-pointer' : ''} ${className}`}
      >
        {renderEmblem(sizeConfig.iconSize)}
        <div className="flex items-center gap-1">
          <span className="font-black text-xs text-white tracking-wider">DIESEL</span>
          <span className="font-black text-xs text-[#FFD700]">✖</span>
        </div>
      </div>
    );
  }

  // Full Brand Logo
  if (variant === 'full') {
    return (
      <div
        onClick={onClick}
        className={`flex items-center ${sizeConfig.gap} ${onClick ? 'cursor-pointer group' : ''} ${className}`}
      >
        <div className="transition-transform group-hover:scale-105">
          {renderEmblem(sizeConfig.iconSize)}
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-1 leading-none">
            <span className={`font-black tracking-wider ${sizeConfig.fontSize} ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
              DIESEL
            </span>
            <span className={`font-black ${sizeConfig.markSize} text-[#FFD700] drop-shadow-[0_0_10px_rgba(255,215,0,0.4)]`}>
              ✖
            </span>
          </div>
          <span className={`font-black tracking-[0.2em] uppercase text-[#38BDF8] ${sizeConfig.subSize} mt-0.5`}>
            FOOTBALL INTELLIGENCE
          </span>
        </div>
      </div>
    );
  }

  // Default: Compact
  return (
    <div
      onClick={onClick}
      className={`flex items-center ${sizeConfig.gap} ${onClick ? 'cursor-pointer group' : ''} ${className}`}
    >
      <div className="transition-transform group-hover:scale-105">
        {renderEmblem(sizeConfig.iconSize)}
      </div>
      <div className="flex items-center gap-1 leading-none">
        <span className={`font-black tracking-wider ${sizeConfig.fontSize} ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
          DIESEL
        </span>
        <span className={`font-black ${sizeConfig.markSize} text-[#FFD700] drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]`}>
          ✖
        </span>
      </div>
    </div>
  );
};
