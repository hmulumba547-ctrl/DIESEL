import React, { useState } from 'react';
import { User as UserIcon, Shield, Bell, Globe, Coins, Crown, CheckCircle2, AlertCircle, LogOut, Edit3, Key, Phone, Mail, MapPin, Calendar, Sparkles, Moon, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { t, formatCurrency } from '../utils/translations';
import { DieselLogo } from './common/DieselLogo';

interface ProfileViewProps {
  currentLang: string;
  currentCurrency: string;
  onChangeLang: (lang: string) => void;
  onChangeCurrency: (curr: string) => void;
  onOpenPremium: () => void;
  onOpenAdmin: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  currentLang,
  currentCurrency,
  onChangeLang,
  onChangeCurrency,
  onOpenPremium,
  onOpenAdmin
}) => {
  const { user, isPremium, isAdmin, isEmailVerified, logout, updateProfile, switchDemoUser } = useAuth();
  
  const [isEditing, setIsEditing] = useState(false);
  const [editFirstName, setEditFirstName] = useState(user?.firstName || '');
  const [editLastName, setEditLastName] = useState(user?.lastName || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [editCountry, setEditCountry] = useState(user?.country || '');
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  const languages = [
    { code: 'fr', name: 'Français 🇫🇷' },
    { code: 'en', name: 'English 🇬🇧' },
    { code: 'es', name: 'Español 🇪🇸' },
    { code: 'pt', name: 'Português 🇵🇹' },
    { code: 'ar', name: 'العربية 🇸🇦' }
  ];

  const currencies = ['EUR', 'USD', 'GBP', 'CDF', 'ZAR', 'NGN', 'XOF', 'XAF'];

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await updateProfile({
      firstName: editFirstName,
      lastName: editLastName,
      phone: editPhone,
      country: editCountry
    });
    if (res.success) {
      setSaveStatus('Profil mis à jour avec succès !');
      setIsEditing(false);
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  const formattedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
    : '19 août 2026';

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 space-y-4 pb-28 text-white">
      
      {/* User Header Profile Card */}
      <div className="bg-gradient-to-br from-[#0F1E3D] via-[#0B132B] to-[#070D1E] border border-slate-700/80 rounded-3xl p-6 shadow-2xl space-y-4 relative overflow-hidden">
        
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#004D98]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
          
          {/* Avatar & Identifiers */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#FFD700] via-[#F59E0B] to-[#D4AF37] flex items-center justify-center font-black text-2xl text-slate-950 shadow-lg shadow-[#FFD700]/20 border border-white/20 flex-shrink-0">
              {user ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}` : 'DX'}
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-black text-lg text-white">
                  {user ? `${user.firstName} ${user.lastName}` : 'Utilisateur DIESEL ✖'}
                </h3>
                
                {/* Role Badge */}
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black flex items-center gap-1 ${
                  user?.role === 'ADMIN'
                    ? 'bg-[#FFD700] text-slate-950 shadow-sm'
                    : user?.role === 'PREMIUM'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950'
                    : 'bg-slate-800 text-slate-400'
                }`}>
                  {user?.role === 'ADMIN' && '👑 ADMIN MASTER'}
                  {user?.role === 'PREMIUM' && '⭐ MEMBRE VIP'}
                  {user?.role === 'FREE' && '👤 COMPTE GRATUIT'}
                </span>
              </div>

              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-500" />
                <span>{user?.email || 'utilisateur@email.com'}</span>
              </p>
            </div>
          </div>

          {/* Quick Edit Action Button */}
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 transition-smooth border border-slate-700"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{isEditing ? 'Fermer' : 'Modifier'}</span>
          </button>

        </div>

        {/* Status Indicators Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3 border-t border-slate-800/80 relative z-10">
          
          <div className="p-3 rounded-2xl bg-[#070D1E]/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 font-bold block uppercase">Statut Email</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              {isEmailVerified ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold text-emerald-400">🟢 Vérifié</span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="text-xs font-bold text-amber-400">🟡 En attente</span>
                </>
              )}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-[#070D1E]/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 font-bold block uppercase">Téléphone</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              {user?.phoneVerified ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold text-emerald-400">🟢 Vérifié</span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-slate-500" />
                  <span className="text-xs font-bold text-slate-400">Non vérifié</span>
                </>
              )}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-[#070D1E]/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 font-bold block uppercase">Abonnement VIP</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              {isPremium ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-[#FFD700]" />
                  <span className="text-xs font-bold text-[#FFD700]">🟡 Actif</span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-slate-500" />
                  <span className="text-xs font-bold text-slate-400">Inactif</span>
                </>
              )}
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-[#070D1E]/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 font-bold block uppercase">Membre Depuis</span>
            <span className="text-xs font-bold text-white block mt-0.5">{formattedDate}</span>
          </div>

        </div>

        {/* Subscription Detail Banner */}
        {user?.subscription && isPremium && (
          <div className="p-3 rounded-2xl bg-[#FFD700]/10 border border-[#FFD700]/30 flex items-center justify-between text-xs">
            <div>
              <span className="text-[10px] font-bold text-[#FFD700] uppercase block">Formule active :</span>
              <span className="font-bold text-white">{user.subscription.planName}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block">Expiration :</span>
              <span className="font-mono font-bold text-slate-200">
                {user.subscription.endDate ? new Date(user.subscription.endDate).toLocaleDateString('fr-FR') : 'Illimité'}
              </span>
            </div>
          </div>
        )}

      </div>

      {/* Edit Profile Form */}
      {isEditing && (
        <div className="bg-[#0B132B] border border-slate-700 rounded-3xl p-5 shadow-xl space-y-4">
          <h4 className="text-xs font-black text-[#FFD700] uppercase tracking-wider flex items-center gap-1.5">
            <Edit3 className="w-4 h-4" />
            <span>Mettre à jour mes informations</span>
          </h4>

          <form onSubmit={handleSaveProfile} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-300 block mb-1">Prénom</label>
                <input
                  type="text"
                  value={editFirstName}
                  onChange={(e) => setEditFirstName(e.target.value)}
                  className="w-full bg-[#070D1E] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#FFD700]"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-300 block mb-1">Nom</label>
                <input
                  type="text"
                  value={editLastName}
                  onChange={(e) => setEditLastName(e.target.value)}
                  className="w-full bg-[#070D1E] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#FFD700]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-300 block mb-1">Téléphone</label>
                <input
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full bg-[#070D1E] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#FFD700]"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-300 block mb-1">Pays</label>
                <input
                  type="text"
                  value={editCountry}
                  onChange={(e) => setEditCountry(e.target.value)}
                  className="w-full bg-[#070D1E] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#FFD700]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#FFD700] to-[#F59E0B] hover:brightness-110 text-slate-950 font-black text-xs transition-smooth"
            >
              Enregistrer les modifications
            </button>
          </form>
        </div>
      )}

      {/* Admin Panel Quick Access Button (Admin Only) */}
      {isAdmin && (
        <div className="bg-gradient-to-r from-[#0F1E3D] via-[#0B132B] to-[#121824] border border-[#FFD700]/50 rounded-2xl p-4 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FFD700] to-[#F59E0B] text-slate-950 flex items-center justify-center font-black text-lg">
              👑
            </div>
            <div>
              <h4 className="text-xs font-black text-white">Panneau d'Administration Master</h4>
              <p className="text-[10px] text-slate-400">Gérez les utilisateurs, rôles, abonnements et diffusions</p>
            </div>
          </div>
          <button
            onClick={onOpenAdmin}
            className="px-4 py-2 rounded-xl bg-[#FFD700] hover:bg-[#F59E0B] text-slate-950 font-black text-xs transition-smooth"
          >
            Accéder à l'Admin
          </button>
        </div>
      )}

      {/* Quick Role Switcher for Sandbox Testing */}
      <div className="bg-[#0F1E3D]/80 border border-slate-800 rounded-2xl p-4 space-y-2">
        <span className="text-[10px] font-bold text-[#38BDF8] uppercase tracking-wider block">
          ⚡ Tester un autre rôle (Sandbox Démo) :
        </span>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => switchDemoUser('ADMIN')}
            className={`p-2 rounded-xl text-xs font-black transition-smooth ${
              user?.role === 'ADMIN'
                ? 'bg-[#FFD700] text-slate-950 shadow-md'
                : 'bg-[#070D1E] border border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            👑 Admin
          </button>
          <button
            onClick={() => switchDemoUser('PREMIUM')}
            className={`p-2 rounded-xl text-xs font-black transition-smooth ${
              user?.role === 'PREMIUM'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'bg-[#070D1E] border border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            ⭐ VIP Pro
          </button>
          <button
            onClick={() => switchDemoUser('FREE')}
            className={`p-2 rounded-xl text-xs font-black transition-smooth ${
              user?.role === 'FREE'
                ? 'bg-blue-500 text-white shadow-md'
                : 'bg-[#070D1E] border border-slate-800 text-slate-300 hover:border-slate-700'
            }`}
          >
            👤 Gratuit
          </button>
        </div>
      </div>

      {/* Language Settings */}
      <div className="bg-[#0F1E3D]/80 border border-slate-800 rounded-2xl p-5 space-y-3">
        <h4 className="text-xs font-black text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#38BDF8]" />
          <span>Langue de l'Interface</span>
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => onChangeLang(l.code)}
              className={`p-3 rounded-xl text-xs font-bold transition-smooth border text-left ${
                currentLang === l.code
                  ? 'bg-[#004D98]/30 border-[#38BDF8] text-[#38BDF8] font-black'
                  : 'bg-[#070D1E] border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              {l.name}
            </button>
          ))}
        </div>
      </div>

      {/* Currency Settings */}
      <div className="bg-[#0F1E3D]/80 border border-slate-800 rounded-2xl p-5 space-y-3">
        <h4 className="text-xs font-black text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Coins className="w-4 h-4 text-[#10B981]" />
          <span>Devise d'Affichage</span>
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {currencies.map((curr) => (
            <button
              key={curr}
              onClick={() => onChangeCurrency(curr)}
              className={`p-2.5 rounded-xl text-xs font-mono font-bold transition-smooth border text-center ${
                currentCurrency === curr
                  ? 'bg-[#10B981]/15 border-[#10B981] text-[#10B981] font-black'
                  : 'bg-[#070D1E] border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              {curr}
            </button>
          ))}
        </div>
      </div>

      {/* Logout Button */}
      <div className="pt-2">
        <button
          onClick={logout}
          className="w-full py-3 px-4 rounded-2xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 font-bold text-xs flex items-center justify-center gap-2 transition-smooth"
        >
          <LogOut className="w-4 h-4" />
          <span>Se déconnecter de mon compte</span>
        </button>
      </div>

    </div>
  );
};
