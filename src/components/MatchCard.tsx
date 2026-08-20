import React from 'react';
import { Star, Sparkles, TrendingUp, ChevronRight, Activity, Clock, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { FootballMatch } from '../types/football';

interface MatchCardProps {
  match: FootballMatch;
  onClick: () => void;
  onToggleFavorite: (id: string) => void;
}

export const MatchCard: React.FC<MatchCardProps> = ({
  match,
  onClick,
  onToggleFavorite
}) => {
  const isLive = match.status === 'LIVE';
  const isFinished = match.status === 'FINISHED';
  const isPostponed = match.status === 'POSTPONED';
  const isCancelled = match.status === 'CANCELLED';
  const isHalfTime = match.status === 'HALF_TIME' || (isLive && match.liveState?.period === 'Mi-temps');

  // Render Status Badge
  const renderStatusBadge = () => {
    if (isLive) {
      return (
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/15 border border-rose-500/40 text-rose-400 text-xs font-black animate-pulse">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
          <span>LIVE • {match.liveState?.minute}'</span>
        </div>
      );
    }
    if (isHalfTime) {
      return (
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-black">
          <span>⏸ HT</span>
        </div>
      );
    }
    if (isFinished) {
      return (
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-black">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>FT</span>
        </div>
      );
    }
    if (isPostponed) {
      return (
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-black">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>REPORTÉ</span>
        </div>
      );
    }
    if (isCancelled) {
      return (
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs font-black">
          <XCircle className="w-3.5 h-3.5" />
          <span>ANNULÉ</span>
        </div>
      );
    }
    // Scheduled
    return (
      <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#070D1E] border border-slate-700/80 text-slate-300 text-xs font-semibold">
        <Clock className="w-3 h-3 text-[#FFD700]" />
        <span>{match.kickoffTime || match.matchDateTime}</span>
      </div>
    );
  };

  return (
    <div
      onClick={onClick}
      className="bg-gradient-to-b from-[#0F1E3D]/95 to-[#0B132B]/95 hover:from-[#14264E] hover:to-[#0F1A38] border border-slate-700/70 hover:border-[#FFD700]/60 rounded-3xl p-4 sm:p-5 transition-smooth cursor-pointer relative overflow-hidden group shadow-xl flex flex-col justify-between"
    >
      {/* Accent Glow Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#004D98] via-[#FFD700] to-[#A50044] opacity-80 group-hover:opacity-100 transition-opacity" />

      {/* Top Bar: Competition & Match ID & Status & Favorite */}
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-base flex-shrink-0">{match.league.countryFlag}</span>
          <div className="min-w-0">
            <span className="font-black text-xs sm:text-sm text-slate-200 tracking-wide uppercase truncate block">
              {match.league.shortName || match.league.name}
            </span>
            <span className="text-[10px] text-slate-400 font-mono block">
              ID: {match.providerMatchId ? `#${match.providerMatchId}` : match.id} • {match.date}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {renderStatusBadge()}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(match.id);
            }}
            className="p-1 rounded-lg hover:bg-[#162A54] text-slate-400 hover:text-[#FFD700] transition-colors"
            title="Ajouter aux favoris"
          >
            <Star
              className={`w-4 h-4 ${
                match.isUserFavorite ? 'fill-[#FFD700] text-[#FFD700]' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Teams & Scores Layout */}
      <div className="bg-[#070D1E]/70 border border-slate-800/80 rounded-2xl p-3.5 my-1.5 space-y-2.5">
        {/* Home Team */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs shadow-md border border-white/20 flex-shrink-0"
              style={{
                backgroundColor: match.homeTeam.logoColor,
                color: match.homeTeam.textColor || '#FFFFFF'
              }}
            >
              {match.homeTeam.code}
            </div>
            <span className="font-black text-sm sm:text-base text-white truncate">
              {match.homeTeam.name}
            </span>
          </div>

          <div className="flex-shrink-0">
            {isLive && match.liveState ? (
              <span className="font-mono font-black text-xl text-white px-2 py-0.5 rounded-lg bg-[#004D98]/40 border border-[#004D98]/60">
                {match.liveState.homeScore}
              </span>
            ) : isFinished && match.finalScore ? (
              <span className="font-mono font-black text-lg text-slate-200">
                {match.finalScore.split('-')[0].trim()}
              </span>
            ) : (
              <span className="text-xs text-slate-500 font-semibold">—</span>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800/80" />

        {/* Away Team */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs shadow-md border border-white/20 flex-shrink-0"
              style={{
                backgroundColor: match.awayTeam.logoColor,
                color: match.awayTeam.textColor || '#FFFFFF'
              }}
            >
              {match.awayTeam.code}
            </div>
            <span className="font-black text-sm sm:text-base text-white truncate">
              {match.awayTeam.name}
            </span>
          </div>

          <div className="flex-shrink-0">
            {isLive && match.liveState ? (
              <span className="font-mono font-black text-xl text-white px-2 py-0.5 rounded-lg bg-[#004D98]/40 border border-[#004D98]/60">
                {match.liveState.awayScore}
              </span>
            ) : isFinished && match.finalScore ? (
              <span className="font-mono font-black text-lg text-slate-200">
                {match.finalScore.split('-')[1]?.trim() || '0'}
              </span>
            ) : (
              <span className="text-xs text-slate-500 font-semibold">—</span>
            )}
          </div>
        </div>
      </div>

      {/* DIESEL ✖ Recommendation & Odds Strip */}
      <div className="mt-2.5 pt-2.5 border-t border-slate-800 flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 min-w-0">
          <Sparkles className="w-3.5 h-3.5 text-[#FFD700] flex-shrink-0" />
          <div className="truncate">
            <span className="text-[10px] text-slate-400 font-medium block">Conseil IA :</span>
            <span className="text-xs font-black text-[#FFD700] truncate block">
              {match.synthesis.mainPredictionTitle}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="text-right">
            <span className="text-[10px] text-slate-400 block">Cote</span>
            <span className="font-mono font-black text-xs text-[#38BDF8]">
              @{match.synthesis.mainPredictionOdds.toFixed(2)}
            </span>
          </div>
          <div className="px-2 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-[10px] font-black flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>{match.synthesis.overallConfidenceScore}%</span>
          </div>
        </div>
      </div>

      {/* Big Official [ ANALYSER ] Button */}
      <div className="mt-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          className="w-full py-2.5 px-4 rounded-xl font-black text-xs tracking-wider uppercase bg-gradient-to-r from-[#FFD700] to-[#FFA000] text-black hover:from-[#FFE55C] hover:to-[#FFB300] transition-smooth shadow-md shadow-[#FFD700]/10 flex items-center justify-center gap-2 group-hover:scale-[1.01]"
        >
          <span>ANALYSER LE MATCH</span>
          <ChevronRight className="w-4 h-4 text-black font-bold" />
        </button>
      </div>
    </div>
  );
};
