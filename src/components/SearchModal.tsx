import React, { useState } from 'react';
import { Search, X, ChevronRight, Trophy } from 'lucide-react';
import { FootballMatch } from '../types/football';
import { trackEvent } from '../services/analyticsService';

interface SearchModalProps {
  matches: FootballMatch[];
  onClose: () => void;
  onSelectMatch: (match: FootballMatch) => void;
  onOpenProposeMatch?: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  matches,
  onClose,
  onSelectMatch,
  onOpenProposeMatch
}) => {
  const [query, setQuery] = useState('');

  const filtered = matches.filter(m => {
    const q = query.toLowerCase();
    return (
      m.homeTeam.name.toLowerCase().includes(q) ||
      m.awayTeam.name.toLowerCase().includes(q) ||
      m.league.name.toLowerCase().includes(q) ||
      m.synthesis.mainPredictionTitle.toLowerCase().includes(q)
    );
  });

  const handleSelect = (m: FootballMatch) => {
    if (query.trim()) {
      trackEvent({
        actionType: 'SEARCH',
        targetId: m.id,
        targetTitle: query.trim(),
        category: m.league.name,
        result: 'SUCCESS'
      });
    }
    onSelectMatch(m);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center p-4 pt-16">
      <div className="bg-[#131926] border border-slate-700 rounded-3xl max-w-xl w-full p-4 shadow-2xl space-y-4 text-white">
        
        {/* Input Bar */}
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3">
          <Search className="w-5 h-5 text-[#D4AF37]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher une équipe, un match, une ligue..."
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center py-6 space-y-3">
              <p className="text-xs text-slate-400">Aucun match déjà chargé pour "{query}"</p>
              {onOpenProposeMatch && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenProposeMatch();
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#D4AF37] text-black font-black text-xs uppercase tracking-wider hover:bg-amber-400 transition-all inline-flex items-center gap-2 shadow-lg"
                >
                  <span>+</span>
                  <span>Proposer et vérifier cette rencontre auprès de l'API</span>
                </button>
              )}
            </div>
          ) : (
            filtered.map((m) => (
              <div
                key={m.id}
                onClick={() => handleSelect(m)}
                className="p-3 rounded-2xl bg-slate-900/60 hover:bg-slate-800 border border-slate-800 flex items-center justify-between cursor-pointer transition-smooth"
              >
                <div>
                  <span className="text-[10px] text-slate-400 font-medium block">
                    {m.league.countryFlag} {m.league.name} • {m.matchDateTime}
                  </span>
                  <h4 className="font-bold text-sm text-white">
                    {m.homeTeam.name} vs {m.awayTeam.name}
                  </h4>
                  <span className="text-xs text-[#D4AF37] font-semibold">
                    Conseil : {m.synthesis.mainPredictionTitle}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </div>
            ))
          )}
        </div>

        {/* Footer Quick Action */}
        {onOpenProposeMatch && (
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
            <span className="text-[11px] text-slate-400">Vous cherchez une autre affiche ?</span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenProposeMatch();
              }}
              className="text-xs text-[#D4AF37] hover:underline font-bold"
            >
              + Proposer une rencontre spécifique
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
