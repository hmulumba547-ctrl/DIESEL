import React, { useState } from 'react';
import { Search, Bell, Crown, ShieldAlert, Globe, Coins } from 'lucide-react';
import { DieselLogo } from './common/DieselLogo';
import { t } from '../utils/translations';

interface HeaderProps {
  isPremium: boolean;
  alertCount: number;
  currentLang: string;
  currentCurrency: string;
  onOpenSearch: () => void;
  onOpenAlerts: () => void;
  onOpenPremium: () => void;
  onOpenAdmin: () => void;
  onChangeLang: (lang: string) => void;
  onChangeCurrency: (curr: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  isPremium,
  alertCount,
  currentLang,
  currentCurrency,
  onOpenSearch,
  onOpenAlerts,
  onOpenPremium,
  onOpenAdmin,
  onChangeLang,
  onChangeCurrency
}) => {
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showCurrMenu, setShowCurrMenu] = useState(false);

  const languages = [
    { code: 'fr', label: '🇫🇷 FR' },
    { code: 'en', label: '🇬🇧 EN' },
    { code: 'es', label: '🇪🇸 ES' },
    { code: 'pt', label: '🇵🇹 PT' },
    { code: 'ar', label: '🇸🇦 AR' }
  ];

  const currencies = ['EUR', 'USD', 'GBP', 'CDF', 'ZAR', 'NGN', 'XOF', 'XAF'];

  return (
    <header className="sticky top-0 z-40 bg-[#070D1E]/95 backdrop-blur-md border-b border-[#1E293B]/80 px-4 py-3 select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        
        {/* Official DIESEL ✖ Logo */}
        <div
          className="cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <DieselLogo variant="full" size="sm" />
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          
          {/* Quick Search */}
          <button
            onClick={onOpenSearch}
            className="p-2 rounded-xl bg-[#0F1E3D] hover:bg-[#162A54] text-slate-300 hover:text-white transition-smooth border border-slate-700/60 flex items-center gap-1.5 text-xs shadow-sm"
            title="Recherche"
          >
            <Search className="w-4 h-4 text-[#FFD700]" />
            <span className="hidden md:inline text-slate-300 font-medium">Rechercher...</span>
          </button>

          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="p-2 rounded-xl bg-[#0F1E3D] hover:bg-[#162A54] text-slate-300 border border-slate-700/60 text-xs font-bold flex items-center gap-1 transition-smooth shadow-sm"
            >
              <Globe className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span className="uppercase text-[11px] font-mono">{currentLang}</span>
            </button>
            {showLangMenu && (
              <div className="absolute right-0 mt-1.5 w-32 bg-[#0B132B] border border-slate-700 rounded-xl shadow-2xl py-1 z-50 overflow-hidden">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => { onChangeLang(l.code); setShowLangMenu(false); }}
                    className={`w-full text-left px-3 py-1.5 text-xs font-bold hover:bg-[#0F1E3D] flex items-center justify-between transition-smooth ${
                      currentLang === l.code ? 'text-[#FFD700] bg-[#004D98]/20' : 'text-slate-300'
                    }`}
                  >
                    <span>{l.label}</span>
                    {currentLang === l.code && <span className="text-[10px] text-[#FFD700]">●</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Currency Selector */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setShowCurrMenu(!showCurrMenu)}
              className="p-2 rounded-xl bg-[#0F1E3D] hover:bg-[#162A54] text-slate-300 border border-slate-700/60 text-xs font-bold flex items-center gap-1 transition-smooth shadow-sm"
            >
              <Coins className="w-3.5 h-3.5 text-[#10B981]" />
              <span className="text-[11px] font-mono">{currentCurrency}</span>
            </button>
            {showCurrMenu && (
              <div className="absolute right-0 mt-1.5 w-28 bg-[#0B132B] border border-slate-700 rounded-xl shadow-2xl py-1 z-50 max-h-48 overflow-y-auto">
                {currencies.map((curr) => (
                  <button
                    key={curr}
                    onClick={() => { onChangeCurrency(curr); setShowCurrMenu(false); }}
                    className={`w-full text-left px-3 py-1.5 text-xs font-mono font-bold hover:bg-[#0F1E3D] flex items-center justify-between transition-smooth ${
                      currentCurrency === curr ? 'text-[#FFD700] bg-[#004D98]/20' : 'text-slate-300'
                    }`}
                  >
                    <span>{curr}</span>
                    {currentCurrency === curr && <span className="text-[10px] text-[#FFD700]">●</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Alerts Notification Bell */}
          <button
            onClick={onOpenAlerts}
            className="relative p-2 rounded-xl bg-[#0F1E3D] hover:bg-[#162A54] text-slate-300 hover:text-white transition-smooth border border-slate-700/60 shadow-sm"
          >
            <Bell className="w-4 h-4" />
            {alertCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C8102E] text-white text-[9px] font-black rounded-full flex items-center justify-center animate-pulse border border-[#070D1E]">
                {alertCount}
              </span>
            )}
          </button>

          {/* Admin Shortcut */}
          <button
            onClick={onOpenAdmin}
            className="p-2 rounded-xl bg-[#0F1E3D] hover:bg-[#162A54] text-slate-400 hover:text-[#FFD700] transition-smooth border border-slate-700/60 shadow-sm"
            title="Back-Office Admin"
          >
            <ShieldAlert className="w-4 h-4" />
          </button>

          {/* VIP PRO Button */}
          <button
            onClick={onOpenPremium}
            className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-smooth ${
              isPremium
                ? 'bg-gradient-to-r from-[#FFD700] via-[#F59E0B] to-[#D4AF37] text-slate-950 shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:brightness-110'
                : 'bg-gradient-to-r from-[#004D98]/40 to-[#A50044]/30 text-[#FFD700] border border-[#FFD700]/50 hover:bg-[#FFD700]/10'
            }`}
          >
            <Crown className="w-3.5 h-3.5" />
            <span className="tracking-wide">{isPremium ? 'VIP ACTIF' : 'PASSER VIP'}</span>
          </button>

        </div>
      </div>
    </header>
  );
};
