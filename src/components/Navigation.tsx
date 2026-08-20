import React from 'react';
import { Home, Trophy, Radio, History, Crown, User } from 'lucide-react';
import { t } from '../utils/translations';

interface NavigationProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  lang: string;
  isLiveActive?: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentTab,
  onSelectTab,
  lang,
  isLiveActive = true
}) => {
  const navItems = [
    { id: 'home', label: t('nav_home', lang), icon: Home },
    { id: 'matches', label: t('nav_matches', lang), icon: Trophy },
    { id: 'live', label: t('nav_live', lang), icon: Radio, isLive: true },
    { id: 'history', label: t('nav_history', lang), icon: History },
    { id: 'premium', label: t('nav_premium', lang), icon: Crown, isAccent: true },
    { id: 'profile', label: t('nav_profile', lang), icon: User }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#070D1E]/95 backdrop-blur-xl border-t border-[#1E293B] px-2 py-2 md:py-3 select-none">
      <div className="max-w-md md:max-w-2xl mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isSelected = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-smooth relative ${
                isSelected
                  ? item.isAccent
                    ? 'text-[#FFD700]'
                    : 'text-[#38BDF8]'
                  : item.isAccent
                  ? 'text-[#FFD700]/70 hover:text-[#FFD700]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="relative">
                <IconComponent className={`w-5 h-5 transition-transform ${isSelected ? 'scale-110' : ''}`} />
                {item.isLive && isLiveActive && (
                  <span className="absolute -top-1 -right-1.5 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]"></span>
                  </span>
                )}
              </div>
              <span className={`text-[10px] font-bold tracking-tight ${isSelected ? 'text-white font-black' : ''}`}>
                {item.label}
              </span>
              {isSelected && (
                <div
                  className={`w-4 h-0.5 rounded-full absolute -bottom-0.5 shadow-[0_0_8px_currentColor] ${
                    item.isAccent ? 'bg-[#FFD700]' : 'bg-[#38BDF8]'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
