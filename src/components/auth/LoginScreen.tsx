import React, { useState } from 'react';
import { Mail, Phone, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Sparkles, AlertCircle, Crown, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DieselLogo } from '../common/DieselLogo';

interface LoginScreenProps {
  onNavigateToRegister: () => void;
  onNavigateToForgotPassword: () => void;
  onNavigateToPhoneOtp: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onNavigateToRegister,
  onNavigateToForgotPassword,
  onNavigateToPhoneOtp
}) => {
  const { login, switchDemoUser, isLoading } = useAuth();
  
  const [authMode, setAuthMode] = useState<'email' | 'phone'>('email');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!identifier.trim()) {
      setErrorMsg(authMode === 'email' ? 'Veuillez entrer votre adresse email.' : 'Veuillez entrer votre numéro de téléphone.');
      return;
    }

    if (authMode === 'phone') {
      onNavigateToPhoneOtp();
      return;
    }

    if (!password) {
      setErrorMsg('Veuillez entrer votre mot de passe.');
      return;
    }

    const res = await login({ identifier, password, rememberMe });
    if (!res.success) {
      setErrorMsg(res.message || 'Identifiants incorrects.');
    }
  };

  const handleDemoLogin = async (role: 'ADMIN' | 'PREMIUM' | 'FREE') => {
    setErrorMsg(null);
    setSuccessMsg(`Connexion rapide en cours : ${role}...`);
    await switchDemoUser(role);
  };

  return (
    <div className="min-h-screen bg-stadium-midnight text-white flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background Stadium Glow Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-[#004D98]/25 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-[#A50044]/20 blur-3xl" />
      </div>

      <div className="max-w-md w-full mx-auto space-y-6 relative z-10">
        
        {/* Header Official Branding */}
        <div className="text-center flex flex-col items-center space-y-2">
          <DieselLogo variant="icon-only" size="lg" />
          
          <div className="flex items-center justify-center gap-1.5 pt-1">
            <h1 className="text-2xl sm:text-3xl font-black tracking-wider text-white">DIESEL</h1>
            <span className="text-2xl sm:text-3xl font-black text-[#FFD700] drop-shadow-[0_0_12px_rgba(255,215,0,0.5)]">✖</span>
          </div>

          <p className="text-xs font-bold text-slate-300">
            Plateforme d'Intelligence & d'Analyses Statistiques Football
          </p>
        </div>

        {/* Auth Mode Toggle Tabs */}
        <div className="bg-[#0B132B]/90 p-1 rounded-2xl border border-slate-800 flex shadow-inner">
          <button
            type="button"
            onClick={() => { setAuthMode('email'); setErrorMsg(null); }}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-smooth flex items-center justify-center gap-1.5 ${
              authMode === 'email'
                ? 'bg-gradient-to-r from-[#FFD700] to-[#F59E0B] text-slate-950 shadow-md font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email & Mot de passe</span>
          </button>
          <button
            type="button"
            onClick={() => { setAuthMode('phone'); setErrorMsg(null); }}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-smooth flex items-center justify-center gap-1.5 ${
              authMode === 'phone'
                ? 'bg-gradient-to-r from-[#FFD700] to-[#F59E0B] text-slate-950 shadow-md font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Phone className="w-3.5 h-3.5" />
            <span>SMS OTP Téléphone</span>
          </button>
        </div>

        {/* Login Form Card */}
        <div className="bg-gradient-to-b from-[#0F1E3D]/95 to-[#0B132B]/95 border border-slate-700/80 rounded-3xl p-6 shadow-2xl space-y-4 backdrop-blur-md">
          
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/50 text-xs text-rose-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/50 text-xs text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Identifier Input */}
            <div>
              <label className="text-xs font-bold text-slate-200 block mb-1.5">
                {authMode === 'email' ? 'Adresse Email' : 'Numéro de téléphone'}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  {authMode === 'email' ? <Mail className="w-4 h-4" /> : <Phone className="w-4 h-4" />}
                </div>
                <input
                  type={authMode === 'email' ? 'email' : 'tel'}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={authMode === 'email' ? 'nom@exemple.com' : '+33 6 12 34 56 78'}
                  className="w-full bg-[#070D1E] border border-slate-700 focus:border-[#FFD700] rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-smooth shadow-inner"
                />
              </div>
            </div>

            {/* Password Input (Email mode only) */}
            {authMode === 'email' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-200">Mot de passe</label>
                  <button
                    type="button"
                    onClick={onNavigateToForgotPassword}
                    className="text-[11px] font-bold text-[#FFD700] hover:underline"
                  >
                    Mot de passe oublié ?
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#070D1E] border border-slate-700 focus:border-[#FFD700] rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-smooth shadow-inner"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {/* Remember Me */}
            {authMode === 'email' && (
              <div className="flex items-center">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-[#FFD700] focus:ring-0"
                  />
                  <span>Se souvenir de moi</span>
                </label>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#FFD700] via-[#F59E0B] to-[#D4AF37] hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-[#FFD700]/20 flex items-center justify-center gap-2 transition-smooth disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>{authMode === 'email' ? 'SE CONNECTER' : 'CONTINUER AVEC SMS OTP'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

          </form>

          {/* Social Logins */}
          <div className="pt-3 border-t border-slate-800/80 space-y-2">
            <span className="text-[10px] text-slate-400 block text-center uppercase tracking-widest font-bold">
              Ou continuer avec
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleDemoLogin('PREMIUM')}
                className="p-2.5 rounded-xl bg-[#070D1E] hover:bg-[#0F1E3D] border border-slate-700/60 flex items-center justify-center gap-2 text-xs font-bold text-slate-200 transition-smooth"
              >
                <span className="text-sm">🌐</span>
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('PREMIUM')}
                className="p-2.5 rounded-xl bg-[#070D1E] hover:bg-[#0F1E3D] border border-slate-700/60 flex items-center justify-center gap-2 text-xs font-bold text-slate-200 transition-smooth"
              >
                <span className="text-sm"></span>
                <span>Apple</span>
              </button>
            </div>
          </div>

          {/* Switch to Register */}
          <div className="text-center pt-2">
            <span className="text-xs text-slate-400">Pas encore de compte ? </span>
            <button
              type="button"
              onClick={onNavigateToRegister}
              className="text-xs font-black text-[#FFD700] hover:underline"
            >
              Créer un compte
            </button>
          </div>

        </div>

        {/* Quick Demo Access Bar */}
        <div className="p-4 rounded-2xl bg-[#0B132B]/80 border border-slate-800 space-y-2 text-center shadow-lg">
          <span className="text-[10px] font-bold text-[#38BDF8] uppercase tracking-wider block">
            ⚡ Accès Rapide Démo (Test Immédiat) :
          </span>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleDemoLogin('ADMIN')}
              className="p-2 rounded-xl bg-[#FFD700]/10 hover:bg-[#FFD700]/20 border border-[#FFD700]/40 text-[#FFD700] text-[11px] font-black transition-smooth"
            >
              👑 Admin Master
            </button>
            <button
              onClick={() => handleDemoLogin('PREMIUM')}
              className="p-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[11px] font-black transition-smooth"
            >
              ⭐ Membre VIP
            </button>
            <button
              onClick={() => handleDemoLogin('FREE')}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-bold transition-smooth"
            >
              👤 Compte Gratuit
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
