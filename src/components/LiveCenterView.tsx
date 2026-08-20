import React from 'react';
import { Radio, Activity, Clock, Flame, Shield, ChevronRight } from 'lucide-react';
import { FootballMatch } from '../types/football';

interface LiveCenterViewProps {
  liveMatches: FootballMatch[];
  onSelectMatch: (match: FootballMatch) => void;
}

export const LiveCenterView: React.FC<LiveCenterViewProps> = ({
  liveMatches,
  onSelectMatch
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-4 space-y-4 pb-24">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <h2 className="text-lg font-black text-white">Centre Live & Matchs en Direct</h2>
          </div>
          <p className="text-xs text-slate-400">Flux d'événements, momentum en direct et $xG$ actualisé</p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-black">
          {liveMatches.length} en cours
        </span>
      </div>

      {liveMatches.length === 0 ? (
        <div className="bg-[#131926] border border-slate-800 rounded-2xl p-10 text-center">
          <Clock className="w-10 h-10 text-slate-600 mx-auto mb-2" />
          <h4 className="text-sm font-bold text-slate-300">Aucun match en direct pour l'instant</h4>
          <p className="text-xs text-slate-500 mt-1">Consultez l'onglet "Matchs" pour les prochaines rencontres.</p>
        </div>
      ) : (
        liveMatches.map((m) => {
          const live = m.liveState;
          if (!live) return null;
          return (
            <div
              key={m.id}
              onClick={() => onSelectMatch(m)}
              className="bg-[#131926] hover:bg-[#172030] border border-slate-800 hover:border-slate-700 rounded-2xl p-5 shadow-xl transition-smooth cursor-pointer space-y-4"
            >
              {/* Top Banner */}
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-400">
                  {m.league.countryFlag} {m.league.name}
                </span>
                <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono font-black animate-pulse">
                  <Activity className="w-3.5 h-3.5" />
                  <span>{live.minute}' — {live.period}</span>
                </div>
              </div>

              {/* Score Display */}
              <div className="grid grid-cols-7 items-center gap-2">
                <div className="col-span-3 text-center sm:text-left flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs shadow-md flex-shrink-0"
                    style={{ backgroundColor: m.homeTeam.logoColor, color: m.homeTeam.textColor || '#FFF' }}
                  >
                    {m.homeTeam.code}
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-white">{m.homeTeam.name}</h4>
                    <span className="text-[11px] text-slate-400">xG: {live.xGHome.toFixed(2)}</span>
                  </div>
                </div>

                <div className="col-span-1 text-center">
                  <span className="font-mono font-black text-2xl md:text-3xl text-[#00F0FF]">
                    {live.homeScore} - {live.awayScore}
                  </span>
                </div>

                <div className="col-span-3 text-center sm:text-right flex items-center justify-end gap-3">
                  <div>
                    <h4 className="font-black text-sm text-white">{m.awayTeam.name}</h4>
                    <span className="text-[11px] text-slate-400">xG: {live.xGAway.toFixed(2)}</span>
                  </div>
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs shadow-md flex-shrink-0"
                    style={{ backgroundColor: m.awayTeam.logoColor, color: m.awayTeam.textColor || '#FFF' }}
                  >
                    {m.awayTeam.code}
                  </div>
                </div>
              </div>

              {/* Possession Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-bold">
                  <span className="text-[#00F0FF]">{live.possessionHome}% Possession</span>
                  <span className="text-[#D4AF37]">{live.possessionAway}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-800 overflow-hidden flex">
                  <div style={{ width: `${live.possessionHome}%` }} className="bg-[#00F0FF]" />
                  <div style={{ width: `${live.possessionAway}%` }} className="bg-[#D4AF37]" />
                </div>
              </div>

              {/* In-game stats quick metrics */}
              <div className="grid grid-cols-4 gap-2 text-center text-xs py-2 bg-slate-900/60 rounded-xl">
                <div>
                  <span className="text-[9px] text-slate-400 block">Tirs Cadrés</span>
                  <span className="font-mono font-bold text-white">{live.shotsOnTargetHome} - {live.shotsOnTargetAway}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 block">Corners</span>
                  <span className="font-mono font-bold text-white">{live.cornersHome} - {live.cornersAway}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 block">Attaques Dang.</span>
                  <span className="font-mono font-bold text-white">{live.dangerousAttacksHome} - {live.dangerousAttacksAway}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 block">Fautes</span>
                  <span className="font-mono font-bold text-white">{live.foulsHome} - {live.foulsAway}</span>
                </div>
              </div>

              {/* Live Events Feed */}
              <div className="space-y-1.5 pt-2 border-t border-slate-800">
                <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Derniers Événements :</h5>
                {live.events.slice(-2).map((ev, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-900/40">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-[#D4AF37]">{ev.minute}'</span>
                      <span className="font-bold text-white">{ev.playerPrimary}</span>
                      <span className="text-[10px] text-slate-400">({ev.description})</span>
                    </div>
                    <span className="text-[10px] font-bold text-slate-300">⚽ {ev.teamName}</span>
                  </div>
                ))}
              </div>

            </div>
          );
        })
      )}

    </div>
  );
};
