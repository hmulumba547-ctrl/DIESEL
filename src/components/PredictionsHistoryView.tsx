import React, { useState } from 'react';
import { History, TrendingUp, CheckCircle2, XCircle, Award, Filter, ShieldCheck } from 'lucide-react';
import { PREDICTION_HISTORY } from '../data/mockData';

export const PredictionsHistoryView: React.FC = () => {
  const [filter, setFilter] = useState<'ALL' | 'WON' | 'LOST'>('ALL');

  const history = PREDICTION_HISTORY.filter(h => {
    if (filter === 'WON') return h.isWon;
    if (filter === 'LOST') return !h.isWon;
    return true;
  });

  const totalWon = PREDICTION_HISTORY.filter(h => h.isWon).length;
  const winRate = ((totalWon / PREDICTION_HISTORY.length) * 100).toFixed(0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 space-y-5 pb-28">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <History className="w-5 h-5 text-[#FFD700]" />
            <span>Historique Certifié & Bilan ROI</span>
          </h2>
          <p className="text-xs text-slate-300">Transparence totale sur l'ensemble des analyses statistiques passées</p>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#004D98]/20 border border-[#004D98]/50 text-[#38BDF8] text-xs font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>Audité DIESEL ✖</span>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-gradient-to-b from-[#0F1E3D] to-[#0B132B] border border-slate-800 rounded-2xl p-4 text-center shadow-lg">
          <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Taux de Réussite</span>
          <span className="font-mono font-black text-2xl text-emerald-400">{winRate}%</span>
        </div>
        <div className="bg-gradient-to-b from-[#0F1E3D] to-[#0B132B] border border-[#FFD700]/30 rounded-2xl p-4 text-center shadow-lg">
          <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">ROI Global</span>
          <span className="font-mono font-black text-2xl text-[#FFD700]">+18.4%</span>
        </div>
        <div className="bg-gradient-to-b from-[#0F1E3D] to-[#0B132B] border border-[#004D98]/40 rounded-2xl p-4 text-center shadow-lg">
          <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Cote Moyenne</span>
          <span className="font-mono font-black text-2xl text-[#38BDF8]">@1.81</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setFilter('ALL')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-smooth ${
            filter === 'ALL'
              ? 'bg-gradient-to-r from-[#FFD700] to-[#F59E0B] text-slate-950 font-black shadow-md'
              : 'bg-[#0F1E3D] text-slate-300 hover:text-white border border-slate-800'
          }`}
        >
          Tous ({PREDICTION_HISTORY.length})
        </button>
        <button
          onClick={() => setFilter('WON')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-smooth ${
            filter === 'WON'
              ? 'bg-emerald-500 text-slate-950 font-black shadow-md'
              : 'bg-[#0F1E3D] text-slate-300 hover:text-white border border-slate-800'
          }`}
        >
          Gagnés ({totalWon})
        </button>
        <button
          onClick={() => setFilter('LOST')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-smooth ${
            filter === 'LOST'
              ? 'bg-[#A50044] text-white font-black shadow-md'
              : 'bg-[#0F1E3D] text-slate-300 hover:text-white border border-slate-800'
          }`}
        >
          Manqués ({PREDICTION_HISTORY.length - totalWon})
        </button>
      </div>

      {/* History Items List */}
      <div className="space-y-3">
        {history.map((item) => (
          <div
            key={item.id}
            className="bg-gradient-to-b from-[#0F1E3D]/90 to-[#0B132B]/90 border border-slate-800/80 rounded-2xl p-4 flex items-center justify-between text-xs transition-smooth hover:border-slate-700 shadow-md"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-slate-400 font-medium">{item.date} • {item.leagueName}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-black flex items-center gap-1 ${
                  item.isWon ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-[#A50044]/30 text-rose-300 border border-[#A50044]/40'
                }`}>
                  {item.isWon ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                  <span>{item.isWon ? 'GAGNÉ' : 'MANQUÉ'}</span>
                </span>
              </div>
              <h4 className="font-bold text-sm text-white">{item.matchTitle}</h4>
              <div className="text-slate-300">
                Conseil : <strong className="text-[#FFD700]">{item.tip}</strong>
              </div>
            </div>

            <div className="text-right space-y-1">
              <span className="text-[10px] text-slate-400 block">Score : {item.finalScore}</span>
              <span className="font-mono font-black text-sm text-[#38BDF8]">@{item.odds.toFixed(2)}</span>
              <span className={`text-[10px] font-black block font-mono ${item.profitUnits > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {item.profitUnits > 0 ? `+${item.profitUnits.toFixed(2)}u` : `${item.profitUnits.toFixed(2)}u`}
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
