import React, { useState, useEffect } from 'react';
import { Mail, CheckCircle2, AlertCircle, RefreshCw, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface VerifyEmailScreenProps {
  email: string;
  demoCode?: string;
  onVerified: () => void;
  onSkipToApp: () => void;
}

export const VerifyEmailScreen: React.FC<VerifyEmailScreenProps> = ({
  email,
  demoCode,
  onVerified,
  onSkipToApp
}) => {
  const { verifyOtp, sendOtp, isLoading } = useAuth();
  const [code, setCode] = useState(demoCode || '');
  const [resendCooldown, setResendCooldown] = useState(60);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    let interval: any = null;
    if (resendCooldown > 0) {
      interval = setInterval(() => {
        setResendCooldown(c => c - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendCooldown]);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (code.trim().length < 6) {
      setErrorMsg('Veuillez entrer le code à 6 chiffres.');
      return;
    }

    const res = await verifyOtp(email, code.trim(), 'EMAIL_VERIFICATION');
    if (res.success) {
      setSuccessMsg('Email vérifié avec succès ! Activation de votre compte...');
      setTimeout(() => {
        onVerified();
      }, 1200);
    } else {
      setErrorMsg(res.message || 'Code de vérification invalide.');
    }
  };

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    setErrorMsg(null);
    const res = await sendOtp(email, 'EMAIL_VERIFICATION');
    if (res.success) {
      setSuccessMsg('Un nouveau code de vérification vous a été envoyé.');
      setResendCooldown(60);
      if (res.demoCode) setCode(res.demoCode);
    } else {
      setErrorMsg(res.message || 'Erreur lors du renvoi.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0E14] text-white flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto space-y-6">
        
        {/* Header Icon */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-[#00F0FF] to-[#3B82F6] flex items-center justify-center mx-auto shadow-xl shadow-[#00F0FF]/20 border border-white/20">
            <Mail className="w-8 h-8 text-slate-950" />
          </div>
          <h2 className="text-xl md:text-2xl font-black text-white">
            Vérifiez votre adresse email
          </h2>
          <p className="text-xs text-slate-300 max-w-sm mx-auto">
            Vérifiez votre adresse email pour activer votre compte. Nous avons envoyé un code de confirmation à :
          </p>
          <span className="font-mono font-bold text-xs text-[#00F0FF] bg-slate-900 px-3 py-1 rounded-full border border-slate-800 inline-block">
            {email}
          </span>
        </div>

        {/* Card */}
        <div className="bg-[#131926] border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-5">
          
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-xs text-rose-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-xs text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-2 text-center">
                Entrez le code à 6 chiffres
              </label>
              <input
                type="text"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="123456"
                className="w-full bg-[#0B0E14] border border-slate-700 focus:border-[#00F0FF] rounded-2xl py-3 text-center font-mono font-black text-2xl tracking-[0.3em] text-[#00F0FF] placeholder-slate-600 focus:outline-none transition-smooth"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || code.length < 6}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#00F0FF] to-[#3B82F6] hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-[#00F0FF]/20 flex items-center justify-center gap-2 transition-smooth disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>CONFIRMER MON EMAIL</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Resend Action */}
          <div className="text-center pt-2 border-t border-slate-800">
            <span className="text-xs text-slate-400 block mb-1">Vous n'avez pas reçu le code ?</span>
            <button
              onClick={handleResend}
              disabled={resendCooldown > 0}
              className={`text-xs font-bold transition-smooth flex items-center justify-center gap-1.5 mx-auto ${
                resendCooldown > 0 ? 'text-slate-500 cursor-not-allowed' : 'text-[#D4AF37] hover:underline'
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>
                {resendCooldown > 0 ? `Renvoyer dans ${resendCooldown}s` : "Renvoyer l'email de vérification"}
              </span>
            </button>
          </div>

        </div>

        {/* Skip to App Link */}
        <div className="text-center">
          <button
            onClick={onSkipToApp}
            className="text-xs text-slate-400 hover:text-white underline font-medium"
          >
            Continuer vers l'application et vérifier plus tard
          </button>
        </div>

      </div>
    </div>
  );
};
