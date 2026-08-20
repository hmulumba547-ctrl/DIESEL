import React, { useState } from 'react';
import { Crown, Check, ShieldCheck, Zap, Sparkles, X } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../data/mockData';
import { formatCurrency } from '../utils/translations';
import { SubscriptionPlan } from '../types/football';
import { DieselLogo } from './common/DieselLogo';

interface PremiumModalProps {
  isPremium: boolean;
  currency: string;
  onClose: () => void;
  onActivate: (plan: SubscriptionPlan) => void;
}

export const PremiumModal: React.FC<PremiumModalProps> = ({
  isPremium,
  currency,
  onClose,
  onActivate
}) => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>('plan_3m');
  const [promoCode, setPromoCode] = useState<string>('');
  const [promoApplied, setPromoApplied] = useState<boolean>(false);

  const selectedPlan = SUBSCRIPTION_PLANS.find(p => p.id === selectedPlanId) || SUBSCRIPTION_PLANS[2];
  const basePrice = selectedPlan.prices[currency] || selectedPlan.prices.EUR || 34.99;
  const finalPrice = promoApplied ? basePrice * 0.8 : basePrice;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-gradient-to-b from-[#0F1E3D] via-[#0B132B] to-[#070D1E] border border-[#FFD700]/50 rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-[0_0_50px_rgba(255,215,0,0.2)] relative my-8 text-white">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/80 text-slate-400 hover:text-white transition-smooth border border-slate-700"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Badge */}
        <div className="text-center space-y-3 mb-6 flex flex-col items-center">
          <DieselLogo variant="icon-only" size="md" />

          <div>
            <h2 className="text-2xl font-black tracking-wide">
              DIESEL <span className="text-[#FFD700] drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]">✖ VIP PRO</span>
            </h2>
            <p className="text-xs text-slate-300 max-w-md mx-auto mt-1">
              Débloquez l'intégralité du moteur prédictif quantitatif, le radar Value Bet en temps réel et les alertes d'experts.
            </p>
          </div>
        </div>

        {/* Feature Checkmarks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6 text-xs text-slate-200 bg-[#070D1E]/80 p-4 rounded-2xl border border-slate-700/80 shadow-inner">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <Check className="w-3.5 h-3.5" />
            </div>
            <span>Matrice complète des 30 matchs</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <Check className="w-3.5 h-3.5" />
            </div>
            <span>Radar Value Bet & Alertes Cotes</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <Check className="w-3.5 h-3.5" />
            </div>
            <span>Probabilités Scores Mi-Temps & Finaux</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <Check className="w-3.5 h-3.5" />
            </div>
            <span>Impact tactique des absences</span>
          </div>
        </div>

        {/* Subscription Plans Selector */}
        <div className="space-y-2.5 mb-6">
          <label className="text-xs font-black text-slate-300 uppercase tracking-wider block">
            Choisissez votre formule d'adhésion :
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {SUBSCRIPTION_PLANS.map((plan) => {
              const isSelected = selectedPlanId === plan.id;
              const price = plan.prices[currency] || plan.prices.EUR;
              return (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-smooth relative ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#004D98]/30 via-[#0F1E3D] to-[#A50044]/20 border-[#FFD700] shadow-lg shadow-[#FFD700]/15'
                      : 'bg-[#070D1E]/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {plan.isPopular && (
                    <span className="absolute -top-2.5 right-3 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#FFD700] to-[#F59E0B] text-slate-950 font-black text-[9px] shadow-sm">
                      {plan.tag}
                    </span>
                  )}
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-black text-xs text-white">{plan.durationTitle}</h4>
                      <span className="text-[10px] text-slate-400">Accès VIP Illimité</span>
                    </div>
                    <div className="text-right">
                      <span className="font-mono font-black text-sm text-[#38BDF8]">
                        {formatCurrency(price, currency)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Promo Code Input */}
        <div className="flex items-center gap-2 mb-6">
          <input
            type="text"
            placeholder="Code promo (ex: DIESEL20)"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
            className="flex-1 bg-[#070D1E] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#FFD700] uppercase font-mono"
          />
          <button
            onClick={() => {
              if (promoCode.trim().length > 0) {
                setPromoApplied(true);
              }
            }}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 transition-smooth border border-slate-700"
          >
            Appliquer
          </button>
        </div>

        {/* Total & Action Button */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
          <div>
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Total à régler</span>
            <span className="font-mono font-black text-xl text-[#FFD700] drop-shadow-[0_0_8px_rgba(255,215,0,0.4)]">
              {formatCurrency(finalPrice, currency)}
            </span>
          </div>

          <button
            onClick={() => {
              onActivate(selectedPlan);
              onClose();
            }}
            className="flex-1 py-3 px-6 rounded-xl bg-gradient-to-r from-[#FFD700] via-[#F59E0B] to-[#D4AF37] hover:brightness-110 text-slate-950 font-black text-sm shadow-[0_0_20px_rgba(255,215,0,0.3)] flex items-center justify-center gap-2 transition-smooth"
          >
            <Zap className="w-4 h-4 fill-slate-950" />
            <span>Activer l'Accès VIP</span>
          </button>
        </div>

        <p className="text-[10px] text-slate-400 text-center mt-3.5">
          🔒 Paiement sécurisé SSL 256-bit • Activation instantanée sans engagement
        </p>

      </div>
    </div>
  );
};
