import React, { useState } from 'react';
import { Lock, Mail, ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DieselLogo } from '../common/DieselLogo';

interface ForgotPasswordScreenProps {
  onBackToLogin: () => void;
}

export const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({ onBackToLogin }) => {
  const { forgotPassword, resetPassword, isLoading } = useAuth();
  
  const [step, setStep] = useState<'REQUEST' | 'VERIFY_AND_RESET' | 'SUCCESS'>('REQUEST');
  const [identifier, setIdentifier] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!identifier.trim()) {
      setErrorMsg('Veuillez entrer votre adresse email ou téléphone.');
      return;
    }

    const res = await forgotPassword(identifier.trim());
    if (res.success) {
      if (res.demoCode) setCode(res.demoCode);
      setStep('VERIFY_AND_RESET');
      setSuccessMsg(res.message || 'Code de réinitialisation généré.');
    } else {
      setErrorMsg(res.message || 'Erreur lors de la demande.');
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!code.trim()) {
      setErrorMsg('Veuillez renseigner le code de sécurité.');
      return;
    }

    if (newPassword.length < 6) {
      setErrorMsg('Le nouveau mot de passe doit comporter au moins 6 caractères.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg('Les mots de passe ne correspondent pas.');
      return;
    }

    const res = await resetPassword({
      identifier: identifier.trim(),
      code: code.trim(),
      newPassword
    });

    if (res.success) {
      setStep('SUCCESS');
    } else {
      setErrorMsg(res.message || 'Échec de la réinitialisation du mot de passe.');
    }
  };

  return (
    <div className="min-h-screen bg-stadium-midnight text-white flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background Stadium Glow Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-[#004D98]/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-[#A50044]/20 blur-3xl" />
      </div>

      <div className="max-w-md w-full mx-auto space-y-6 relative z-10">
        
        {/* Back navigation */}
        {step !== 'SUCCESS' && (
          <div className="flex items-center justify-between">
            <button
              onClick={onBackToLogin}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0F1E3D] hover:bg-[#162A54] border border-slate-700/60 text-xs font-bold text-slate-300 hover:text-white transition-smooth"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Retour à la connexion</span>
            </button>
            <DieselLogo variant="compact" size="xs" />
          </div>
        )}

        {/* Branding & Title */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#FFD700] via-[#F59E0B] to-[#D4AF37] flex items-center justify-center mx-auto shadow-xl shadow-[#FFD700]/20 border border-white/20">
            <Lock className="w-7 h-7 text-slate-950" />
          </div>
          <h2 className="text-xl md:text-2xl font-black text-white">
            {step === 'SUCCESS' ? 'Mot de passe réinitialisé' : 'Récupération de compte'}
          </h2>
          <p className="text-xs text-slate-300">
            {step === 'REQUEST' && 'Entrez votre email ou téléphone pour recevoir un code de sécurité'}
            {step === 'VERIFY_AND_RESET' && 'Entrez le code reçu et choisissez un nouveau mot de passe sécurisé'}
            {step === 'SUCCESS' && 'Votre compte a été sécurisé et mis à jour'}
          </p>
        </div>

        {/* Card */}
        <div className="bg-gradient-to-b from-[#0F1E3D]/95 to-[#0B132B]/95 border border-slate-700/80 rounded-3xl p-6 shadow-2xl space-y-4 backdrop-blur-md">
          
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/50 text-xs text-rose-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && step !== 'SUCCESS' && (
            <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/50 text-xs text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* STEP 1: REQUEST */}
          {step === 'REQUEST' && (
            <form onSubmit={handleRequestCode} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">Email ou Téléphone</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="email@exemple.com ou +336..."
                    className="w-full bg-[#070D1E] border border-slate-700 focus:border-[#FFD700] rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-smooth"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FFD700] via-[#F59E0B] to-[#D4AF37] hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-[#FFD700]/20 flex items-center justify-center gap-2 transition-smooth disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>ENVOYER LE CODE DE SÉCURITÉ</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* STEP 2: VERIFY AND RESET */}
          {step === 'VERIFY_AND_RESET' && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">Code de sécurité (OTP)</label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="123456"
                  maxLength={6}
                  className="w-full bg-[#070D1E] border border-slate-700 focus:border-[#FFD700] rounded-xl px-3 py-2.5 text-center text-lg font-mono font-bold text-[#FFD700] tracking-widest focus:outline-none transition-smooth"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">Nouveau mot de passe</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min. 6 caractères"
                    className="w-full bg-[#070D1E] border border-slate-700 focus:border-[#FFD700] rounded-xl pl-9 pr-9 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-smooth"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-slate-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">Confirmer le nouveau mot de passe</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirmer mot de passe"
                    className="w-full bg-[#070D1E] border border-slate-700 focus:border-[#FFD700] rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-smooth"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FFD700] via-[#F59E0B] to-[#D4AF37] hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-[#FFD700]/20 flex items-center justify-center gap-2 transition-smooth disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>ENREGISTRER LE NOUVEAU MOT DE PASSE</span>
                    <ShieldCheck className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* STEP 3: SUCCESS */}
          {step === 'SUCCESS' && (
            <div className="text-center space-y-4 py-3">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40 animate-pulse">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-black text-white">Succès !</h3>
                <p className="text-xs text-slate-300">
                  Votre mot de passe a été réinitialisé avec succès. Vous pouvez maintenant vous connecter.
                </p>
              </div>

              <button
                onClick={onBackToLogin}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FFD700] via-[#F59E0B] to-[#D4AF37] hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-[#FFD700]/20 flex items-center justify-center gap-2 transition-smooth"
              >
                <span>SE CONNECTER MAINTENANT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
