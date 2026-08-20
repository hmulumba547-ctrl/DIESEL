import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { DieselLogo } from '../common/DieselLogo';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 1900);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 bg-[#070D1E] flex flex-col items-center justify-center p-6 text-white select-none overflow-hidden">
      
      {/* Background Stadium Glow & Atmospheric Light Beams */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#004D98]/30 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-[#A50044]/25 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#FFD700]/10 blur-[100px]" />
      </div>

      {/* Official DIESEL ✖ Splash Emblem */}
      <DieselLogo variant="splash" size="hero" />

      {/* Loading Progression Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="w-48 sm:w-56 h-1.5 bg-slate-900/90 rounded-full overflow-hidden mt-8 border border-white/10 relative z-10"
      >
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
          className="h-full bg-gradient-to-r from-[#004D98] via-[#FFD700] to-[#A50044] rounded-full shadow-[0_0_10px_rgba(255,215,0,0.8)]"
        />
      </motion.div>

      {/* Version Tag */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-6 text-[11px] font-mono tracking-widest text-slate-400 z-10"
      >
        v2.4.0 • PRO FOOTBALL QUANTUM ENGINE
      </motion.div>
    </div>
  );
};
