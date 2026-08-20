import React, { useState, useEffect } from 'react';
import { Phone, ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, RefreshCw, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DieselLogo } from '../common/DieselLogo';

interface PhoneOtpScreenProps {
  onBack: () => void;
  onSuccess: () => void;
}

const COUNTRIES = [
  { name: 'France', code: 'FR', dial: '+33', flag: '🇫🇷' },
  { name: 'RD Congo', code: 'CD', dial: '+243', flag: '🇨🇩' },
  { name: 'Côte d’Ivoire', code: 'CI', dial: '+225', flag: '🇨🇮' },
  { name: 'Sénégal', code: 'SN', dial: '+221', flag: '🇸🇳' },
  { name: 'Cameroun', code: 'CM', dial: '+237', flag: '🇨🇲' },
  { name: 'Maroc', code: 'MA', dial: '+212', flag: '🇲🇦' },
  { name: 'Algérie', code: 'DZ', dial: '+213', flag: '🇩🇿' },
  { name: 'Belgique', code: 'BE', dial: '+32', flag: '🇧🇪' },
  { name: 'Suisse', code: 'CH', dial: '+41', flag: '🇨🇭' },
  { name: 'États-Unis', code: 'US', dial: '+1', flag: '🇺🇸' },
  { name: 'Royaume-Uni', code: 'GB', dial: '+44', flag: '🇬🇧' }
];

export const PhoneOtpScreen: React.FC<PhoneOtpScreenProps> = ({ onBack, onSuccess }) => {
  const { sendOtp, verifyOtp, isLoading } = useAuth();
  
  const [step, setStep] = useState<'PHONE_INPUT' | 'OTP_INPUT'>('PHONE_INPUT');
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [resendTimer, setResendTimer] = useState(60);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const fullPhoneNumber = `${selectedCountry.dial}${phoneNumber.trim().replace(/^0/, '')}`;

  useEffect(() => {
    let interval: any = null;
    if (step === 'OTP_INPUT' && resendTimer > 0) {
      interval = setInterval(() => setResendTimer(t => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, resendTimer]);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!phoneNumber.trim()) {
      setErrorMsg('Veuillez renseigner votre numéro de téléphone.');
      return;
    }

    const res = await sendOtp(fullPhoneNumber, 'PHONE_LOGIN');
    if (res.success) {
      setStep('OTP_INPUT');
      setResendTimer(60);
      if (res.demoCode) setOtpCode(res.demoCode);
      setSuccessMsg(`Code SMS envoyé au ${fullPhoneNumber}`);
    } else {
      setErrorMsg(res.message || "Erreur lors de l'envoi du code.");
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!otpCode.trim() || otpCode.length < 6) {
      setErrorMsg('Veuillez saisir le code à 6 chiffres reçu par SMS.');
      return;
    }

    const res = await verifyOtp(fullPhoneNumber, otpCode.trim(), 'PHONE_LOGIN');
    if (res.success) {
      onSuccess();
    } else {
      setErrorMsg(res.message || 'Code de vérification incorrect ou expiré.');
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
        
        {/* Back navigation & Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={step === 'OTP_INPUT' ? () => setStep('PHONE_INPUT') : onBack}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0F1E3D] hover:bg-[#162A54] border border-slate-700/60 text-xs font-bold text-slate-300 hover:text-white transition-smooth"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{step === 'OTP_INPUT' ? 'Changer de numéro' : 'Retour'}</span>
          </button>
          
          <DieselLogo variant="compact" size="xs" />
        </div>

        {/* Title */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#FFD700] via-[#F59E0B] to-[#D4AF37] flex items-center justify-center mx-auto shadow-xl shadow-[#FFD700]/20 border border-white/20">
            <Phone className="w-7 h-7 text-slate-950" />
          </div>
          <h2 className="text-2xl font-black text-white">Connexion SMS OTP</h2>
          <p className="text-xs text-slate-300">
            {step === 'PHONE_INPUT' 
              ? 'Recevez instantanément un code de connexion sécurisé par SMS'
              : `Code de vérification envoyé au ${fullPhoneNumber}`
            }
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

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/50 text-xs text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* STEP 1: Phone input */}
          {step === 'PHONE_INPUT' && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">Numéro de téléphone portable</label>
                <div className="flex gap-2">
                  <select
                    value={selectedCountry.code}
                    onChange={(e) => {
                      const c = COUNTRIES.find(cnt => cnt.code === e.target.value);
                      if (c) setSelectedCountry(c);
                    }}
                    className="bg-[#070D1E] border border-slate-700 rounded-xl px-2 py-2.5 text-xs text-white focus:outline-none w-28 flex-shrink-0"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.dial}
                      </option>
                    ))}
                  </select>
                  <div className="relative flex-1">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="6 12 34 56 78"
                      className="w-full bg-[#070D1E] border border-slate-700 focus:border-[#FFD700] rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-smooth"
                    />
                  </div>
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
                    <span>ENVOYER LE CODE SMS</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* STEP 2: OTP verification */}
          {step === 'OTP_INPUT' && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">Code de confirmation SMS</label>
                <input
                  type="text"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="123456"
                  maxLength={6}
                  className="w-full bg-[#070D1E] border border-slate-700 focus:border-[#FFD700] rounded-xl px-3 py-3 text-center text-xl font-mono font-bold text-[#FFD700] tracking-widest focus:outline-none transition-smooth"
                />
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
                    <span>VALIDER & SE CONNECTER</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="text-center pt-1">
                {resendTimer > 0 ? (
                  <span className="text-[11px] text-slate-400">
                    Renvoyer un code dans <strong className="text-white font-mono">{resendTimer}s</strong>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleSendOtp}
                    className="text-xs font-bold text-[#FFD700] hover:underline inline-flex items-center gap-1"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Renvoyer un nouveau code SMS</span>
                  </button>
                )}
              </div>
            </form>
          )}

        </div>

      </div>
    </div>
  );
};
