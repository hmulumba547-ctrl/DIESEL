import React, { useState } from 'react';
import { User, Mail, Phone, Lock, Eye, EyeOff, Globe, ArrowRight, ArrowLeft, CheckCircle2, AlertCircle, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DieselLogo } from '../common/DieselLogo';

interface RegisterScreenProps {
  onNavigateToLogin: () => void;
  onRegisteredSuccess: (email: string, demoCode?: string) => void;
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
  { name: 'Canada', code: 'CA', dial: '+1', flag: '🇨🇦' },
  { name: 'Royaume-Uni', code: 'GB', dial: '+44', flag: '🇬🇧' },
  { name: 'États-Unis', code: 'US', dial: '+1', flag: '🇺🇸' },
  { name: 'Brésil', code: 'BR', dial: '+55', flag: '🇧🇷' },
  { name: 'Afrique du Sud', code: 'ZA', dial: '+27', flag: '🇿🇦' }
];

export const RegisterScreen: React.FC<RegisterScreenProps> = ({
  onNavigateToLogin,
  onRegisteredSuccess
}) => {
  const { register, isLoading } = useAuth();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Password strength calculation
  const getPasswordStrength = () => {
    if (!password) return { score: 0, label: 'Vide', color: 'bg-slate-700' };
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 1) return { score: 25, label: 'Faible', color: 'bg-rose-500' };
    if (score === 2) return { score: 50, label: 'Moyen', color: 'bg-amber-500' };
    if (score === 3) return { score: 75, label: 'Bon', color: 'bg-[#38BDF8]' };
    return { score: 100, label: 'Excellent', color: 'bg-emerald-500' };
  };

  const strength = getPasswordStrength();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!firstName.trim() || !lastName.trim()) {
      setErrorMsg('Veuillez renseigner votre nom et prénom.');
      return;
    }

    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Veuillez entrer une adresse email valide.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Le mot de passe doit comporter au moins 6 caractères.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Les deux mots de passe ne sont pas identiques.');
      return;
    }

    if (!acceptTerms) {
      setErrorMsg("Veuillez accepter les conditions d'utilisation.");
      return;
    }

    const fullPhone = phone.trim() ? `${selectedCountry.dial}${phone.trim().replace(/^0/, '')}` : '';

    const res = await register({
      firstName,
      lastName,
      email,
      phone: fullPhone,
      country: selectedCountry.name,
      countryCode: selectedCountry.code,
      password,
      confirmPassword,
      acceptTerms
    });

    if (res.success) {
      onRegisteredSuccess(email, res.demoCode);
    } else {
      setErrorMsg(res.message || "Erreur lors de l'inscription.");
    }
  };

  return (
    <div className="min-h-screen bg-stadium-midnight text-white flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background Stadium Glow Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-[#004D98]/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-[#A50044]/20 blur-3xl" />
      </div>

      <div className="max-w-md w-full mx-auto space-y-5 relative z-10">
        
        {/* Back button & Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={onNavigateToLogin}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0F1E3D] hover:bg-[#162A54] border border-slate-700/60 text-xs font-bold text-slate-300 hover:text-white transition-smooth"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Connexion</span>
          </button>
          
          <DieselLogo variant="compact" size="xs" />
        </div>

        <div className="text-center space-y-1">
          <h2 className="text-2xl font-black tracking-wide text-white">Créer un compte</h2>
          <p className="text-xs text-slate-300">Rejoignez la communauté VIP DIESEL ✖</p>
        </div>

        {/* Card */}
        <div className="bg-gradient-to-b from-[#0F1E3D]/95 to-[#0B132B]/95 border border-slate-700/80 rounded-3xl p-6 shadow-2xl space-y-4 backdrop-blur-md">
          
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/50 text-xs text-rose-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            
            {/* Nom & Prénom */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="text-[11px] font-bold text-slate-300 block mb-1">Prénom</label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Jean"
                  className="w-full bg-[#070D1E] border border-slate-700 focus:border-[#FFD700] rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-smooth"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-300 block mb-1">Nom</label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Dupont"
                  className="w-full bg-[#070D1E] border border-slate-700 focus:border-[#FFD700] rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-smooth"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-[11px] font-bold text-slate-300 block mb-1">Adresse Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jean.dupont@email.com"
                  className="w-full bg-[#070D1E] border border-slate-700 focus:border-[#FFD700] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-smooth"
                />
              </div>
            </div>

            {/* Country & Phone */}
            <div>
              <label className="text-[11px] font-bold text-slate-300 block mb-1">Pays & Téléphone</label>
              <div className="flex gap-2">
                <select
                  value={selectedCountry.code}
                  onChange={(e) => {
                    const c = COUNTRIES.find(cnt => cnt.code === e.target.value);
                    if (c) setSelectedCountry(c);
                  }}
                  className="bg-[#070D1E] border border-slate-700 rounded-xl px-2 py-2 text-xs text-white focus:outline-none w-28 flex-shrink-0"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.dial}
                    </option>
                  ))}
                </select>
                <div className="relative flex-1">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="6 12 34 56 78"
                    className="w-full bg-[#070D1E] border border-slate-700 focus:border-[#FFD700] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-smooth"
                  />
                </div>
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-[11px] font-bold text-slate-300 block mb-1">Mot de passe</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#070D1E] border border-slate-700 focus:border-[#FFD700] rounded-xl pl-9 pr-9 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-smooth"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password strength meter */}
              {password && (
                <div className="mt-1.5 space-y-1">
                  <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className={`h-full transition-all duration-300 ${strength.color}`} style={{ width: `${strength.score}%` }} />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Sécurité : <strong className="text-white">{strength.label}</strong></span>
                    <span>Min. 6 caractères</span>
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-[11px] font-bold text-slate-300 block mb-1">Confirmer le mot de passe</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#070D1E] border border-slate-700 focus:border-[#FFD700] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-smooth"
                />
              </div>
            </div>

            {/* Terms checkbox */}
            <div className="pt-1">
              <label className="flex items-start gap-2 cursor-pointer text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded bg-slate-900 border-slate-700 text-[#FFD700] focus:ring-0"
                />
                <span className="text-[11px] leading-tight">
                  J'accepte les <a href="#" className="text-[#FFD700] hover:underline">conditions d'utilisation</a> et la politique de confidentialité DIESEL ✖.
                </span>
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#FFD700] via-[#F59E0B] to-[#D4AF37] hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-[#FFD700]/20 flex items-center justify-center gap-2 transition-smooth disabled:opacity-50 mt-2"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>CRÉER MON COMPTE DIESEL ✖</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

          </form>

        </div>

      </div>
    </div>
  );
};
