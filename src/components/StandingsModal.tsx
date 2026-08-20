import React, { useEffect, useState } from 'react';
import { X, Trophy, Shield, ChevronRight, Sparkles, Loader2 } from 'lucide-react';
import { LeagueStandingItem } from '../types/football';
import { footballApiClient } from '../services/footballApi';

interface StandingsModalProps {
  competitionId: string;
  competitionName: string;
  countryFlag: string;
  onClose: () => void;
}

export const StandingsModal: React.FC<StandingsModalProps> = ({
  competitionId,
  competitionName,
  countryFlag,
  onClose
}) => {
  const [standings, setStandings] = useState<LeagueStandingItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      const data = await footballApiClient.getStandings(competitionId);
      if (mounted) {
        setStandings(data);
        setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [competitionId]);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-gradient-to-b from-[#0F1E3D] to-[#070D1E] border border-slate-700/80 rounded-3xl max-w-2xl w-full p-5 shadow-2xl space-y-4 text-white max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">{countryFlag}</span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-base text-white tracking-wide">{competitionName}</h3>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-[#FFD700]/10 text-[#FFD700] border border-[#FFD700]/30">
                  Saison 2025/2026
                </span>
              </div>
              <p className="text-xs text-slate-400">Classement officiel en direct</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-[#162A54] text-slate-400 hover:text-white transition-smooth"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Table */}
        <div className="overflow-y-auto flex-1 pr-1 space-y-2">
          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center gap-3 text-slate-400">
              <Loader2 className="w-7 h-7 text-[#FFD700] animate-spin" />
              <span className="text-xs font-medium">Chargement du classement officiel...</span>
            </div>
          ) : standings.length === 0 ? (
            <div className="py-10 text-center text-slate-400 text-xs">
              Les données de cette compétition sont momentanément indisponibles.
            </div>
          ) : (
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800 text-[11px] font-bold">
                  <th className="py-2 px-1 text-center w-8">#</th>
                  <th className="py-2 px-2">ÉQUIPE</th>
                  <th className="py-2 px-1 text-center w-8">J</th>
                  <th className="py-2 px-1 text-center w-8">V</th>
                  <th className="py-2 px-1 text-center w-8">N</th>
                  <th className="py-2 px-1 text-center w-8">D</th>
                  <th className="py-2 px-1 text-center w-10">DIFF</th>
                  <th className="py-2 px-2 text-center w-10 font-black text-[#FFD700]">PTS</th>
                  <th className="py-2 px-2 text-center w-24 hidden sm:table-cell">FORME</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {standings.map((item) => {
                  const isTop4 = item.position <= 4;
                  return (
                    <tr
                      key={item.position}
                      className={`hover:bg-[#14264E]/60 transition-colors ${
                        item.position === 1 ? 'bg-[#FFD700]/5 font-semibold' : ''
                      }`}
                    >
                      <td className="py-2.5 px-1 text-center">
                        <span
                          className={`inline-flex items-center justify-center w-5 h-5 rounded-md text-[10px] font-black ${
                            item.position === 1
                              ? 'bg-[#FFD700] text-black shadow-sm'
                              : isTop4
                              ? 'bg-[#004D98] text-white'
                              : 'text-slate-400'
                          }`}
                        >
                          {item.position}
                        </span>
                      </td>
                      <td className="py-2.5 px-2">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-5 h-5 rounded-md flex items-center justify-center text-[9px] font-black flex-shrink-0"
                            style={{
                              backgroundColor: item.team.logoColor,
                              color: item.team.textColor || '#FFFFFF'
                            }}
                          >
                            {item.team.code}
                          </div>
                          <span className="font-bold text-white truncate max-w-[130px] sm:max-w-[200px]">
                            {item.team.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-2.5 px-1 text-center text-slate-300 font-mono">{item.played}</td>
                      <td className="py-2.5 px-1 text-center text-emerald-400 font-mono font-semibold">{item.won}</td>
                      <td className="py-2.5 px-1 text-center text-slate-400 font-mono">{item.drawn}</td>
                      <td className="py-2.5 px-1 text-center text-rose-400 font-mono">{item.lost}</td>
                      <td className="py-2.5 px-1 text-center text-slate-300 font-mono font-bold">
                        {item.goalDifference > 0 ? `+${item.goalDifference}` : item.goalDifference}
                      </td>
                      <td className="py-2.5 px-2 text-center font-mono font-black text-sm text-[#FFD700]">
                        {item.points}
                      </td>
                      <td className="py-2.5 px-2 text-center hidden sm:table-cell">
                        <div className="flex items-center justify-center gap-1">
                          {item.formLetters.map((letter, idx) => (
                            <span
                              key={idx}
                              className={`w-4 h-4 rounded text-[9px] font-black flex items-center justify-center ${
                                letter === 'V'
                                  ? 'bg-emerald-600 text-white'
                                  : letter === 'N'
                                  ? 'bg-slate-600 text-white'
                                  : 'bg-rose-600 text-white'
                              }`}
                            >
                              {letter}
                            </span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Legend */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#004D98]"></span>
              <span>Qualif. Ligue des Champions</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>V = Victoire</span>
            </div>
          </div>
          <span className="font-mono text-slate-500">Mise à jour en direct</span>
        </div>

      </div>
    </div>
  );
};
