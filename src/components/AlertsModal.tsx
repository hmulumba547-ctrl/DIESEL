import React from 'react';
import { Bell, X, Sparkles, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { FootballMatch } from '../types/football';

interface AlertsModalProps {
  onClose: () => void;
  onSelectMatch?: (match: FootballMatch) => void;
}

export const AlertsModal: React.FC<AlertsModalProps> = ({ onClose }) => {
  const alerts = [
    {
      id: 1,
      title: '🚨 ALERTE VALUE BET CONFIRMÉE',
      desc: 'PSG vs Marseille : Paris SG & Over 1.5 Buts @1.95 offre +20.9% de value.',
      time: 'Il y a 10 min',
      type: 'value'
    },
    {
      id: 2,
      title: '⚽ BUT EN DIRECT (68\')',
      desc: 'PSG 2 - 1 OM : Ousmane Dembélé redonne l\'avantage à Paris !',
      time: 'Il y a 25 min',
      type: 'live'
    },
    {
      id: 3,
      title: '⚠️ ABSENCE MAJEURE CONFIRMÉE',
      desc: 'Rodri forfait pour Real Madrid vs Manchester City. Impact défensif critique.',
      time: 'Il y a 1h',
      type: 'injury'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center p-4 pt-16">
      <div className="bg-gradient-to-b from-[#0F1E3D] to-[#0B132B] border border-slate-700/80 rounded-3xl max-w-lg w-full p-5 shadow-2xl space-y-4 text-white">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#FFD700]" />
            <h3 className="font-black text-sm">Notifications & Alertes DIESEL ✖</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-[#162A54] text-slate-400 hover:text-white transition-smooth">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Alerts List */}
        <div className="space-y-2.5">
          {alerts.map((al) => (
            <div key={al.id} className="p-3.5 rounded-2xl bg-[#070D1E]/90 border border-slate-800/80 space-y-1 hover:border-slate-700 transition-smooth">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-[#FFD700]">{al.title}</span>
                <span className="text-[10px] text-slate-400">{al.time}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{al.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
