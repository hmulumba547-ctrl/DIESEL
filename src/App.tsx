import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SplashScreen } from './components/auth/SplashScreen';
import { LoginScreen } from './components/auth/LoginScreen';
import { RegisterScreen } from './components/auth/RegisterScreen';
import { VerifyEmailScreen } from './components/auth/VerifyEmailScreen';
import { PhoneOtpScreen } from './components/auth/PhoneOtpScreen';
import { ForgotPasswordScreen } from './components/auth/ForgotPasswordScreen';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { HomeScreen } from './components/HomeScreen';
import { MatchCard } from './components/MatchCard';
import { MatchDetailView } from './components/MatchDetailView';
import { LiveCenterView } from './components/LiveCenterView';
import { PredictionsHistoryView } from './components/PredictionsHistoryView';
import { PremiumModal } from './components/PremiumModal';
import { ProfileView } from './components/ProfileView';
import { AdminDashboard } from './components/AdminDashboard';
import { SearchModal } from './components/SearchModal';
import { AlertsModal } from './components/AlertsModal';
import { ProposeMatchModal } from './components/ProposeMatchModal';
import { footballApiClient, validateFootballMatches, isValidFootballMatch } from './services/footballApi';
import { FootballMatch, SubscriptionPlan } from './types/football';
import { Flame, Shield, TrendingUp, Sparkles, Filter, AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';
import { t } from './utils/translations';
import { DieselLogo } from './components/common/DieselLogo';

type AuthView = 'LOGIN' | 'REGISTER' | 'VERIFY_EMAIL' | 'PHONE_OTP' | 'FORGOT_PASSWORD';

const MainAppContent: React.FC = () => {
  const { user, isAuthenticated, isPremium, isAdmin, isEmailVerified, isLoading } = useAuth();
  
  const [showSplash, setShowSplash] = useState(true);
  const [authView, setAuthView] = useState<AuthView>('LOGIN');
  const [pendingEmail, setPendingEmail] = useState('');
  const [pendingDemoCode, setPendingDemoCode] = useState<string | undefined>();

  // App navigation state
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [selectedMatch, setSelectedMatch] = useState<FootballMatch | null>(null);
  const [matches, setMatches] = useState<FootballMatch[]>([]);
  const [loadingMatches, setLoadingMatches] = useState<boolean>(false);
  const [selectedLeagueFilter, setSelectedLeagueFilter] = useState<string>('ALL');

  // Preferences & Modals
  const [currentLang, setCurrentLang] = useState<string>('fr');
  const [currentCurrency, setCurrentCurrency] = useState<string>('EUR');
  const [showPremiumModal, setShowPremiumModal] = useState<boolean>(false);
  const [showSearchModal, setShowSearchModal] = useState<boolean>(false);
  const [showProposeMatchModal, setShowProposeMatchModal] = useState<boolean>(false);
  const [showAlertsModal, setShowAlertsModal] = useState<boolean>(false);

  // Load matches from real API with systematic robust validation
  const refreshMatches = async () => {
    setLoadingMatches(true);
    try {
      const data = await footballApiClient.getMatches({ filter: 'ALL' });
      // Validation systématique et robuste des champs obligatoires (id, homeTeam, awayTeam, status)
      const validatedMatches = validateFootballMatches(data);
      setMatches(validatedMatches);
    } catch (e) {
      console.warn('Erreur chargement matchs réels:', e);
      setMatches([]);
    } finally {
      setLoadingMatches(false);
    }
  };

  React.useEffect(() => {
    if (isAuthenticated) {
      refreshMatches();
    }
  }, [isAuthenticated]);

  // 1. Splash Screen
  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  // 2. Unauthenticated State Router
  if (!isAuthenticated) {
    if (authView === 'REGISTER') {
      return (
        <RegisterScreen
          onNavigateToLogin={() => setAuthView('LOGIN')}
          onRegisteredSuccess={(email, demoCode) => {
            setPendingEmail(email);
            setPendingDemoCode(demoCode);
            setAuthView('VERIFY_EMAIL');
          }}
        />
      );
    }

    if (authView === 'VERIFY_EMAIL') {
      return (
        <VerifyEmailScreen
          email={pendingEmail || user?.email || 'utilisateur@email.com'}
          demoCode={pendingDemoCode}
          onVerified={() => setAuthView('LOGIN')}
          onSkipToApp={() => setAuthView('LOGIN')}
        />
      );
    }

    if (authView === 'PHONE_OTP') {
      return (
        <PhoneOtpScreen
          onBack={() => setAuthView('LOGIN')}
          onSuccess={() => setAuthView('LOGIN')}
        />
      );
    }

    if (authView === 'FORGOT_PASSWORD') {
      return (
        <ForgotPasswordScreen
          onBackToLogin={() => setAuthView('LOGIN')}
        />
      );
    }

    return (
      <LoginScreen
        onNavigateToRegister={() => setAuthView('REGISTER')}
        onNavigateToForgotPassword={() => setAuthView('FORGOT_PASSWORD')}
        onNavigateToPhoneOtp={() => setAuthView('PHONE_OTP')}
      />
    );
  }

  // 3. Authenticated App Layout
  const handleToggleFavorite = (matchId: string) => {
    setMatches(prev => prev.map(m => {
      if (m.id === matchId) {
        return { ...m, isUserFavorite: !m.isUserFavorite };
      }
      return m;
    }));
    if (selectedMatch && selectedMatch.id === matchId) {
      setSelectedMatch(prev => prev ? { ...prev, isUserFavorite: !prev.isUserFavorite } : null);
    }
  };

  const handleActivatePlan = (plan: SubscriptionPlan) => {
    setShowPremiumModal(false);
  };

  const filteredMatches = matches.filter(m => {
    if (selectedLeagueFilter === 'ALL') return true;
    return m.league.id === selectedLeagueFilter;
  });

  const liveMatches = matches.filter(m => m.status === 'LIVE');

  return (
    <div className="min-h-screen bg-stadium-midnight text-slate-100 flex flex-col selection:bg-[#FFD700] selection:text-[#070D1E]">
      
      {/* Email Verification Reminder Banner */}
      {!isEmailVerified && (
        <div className="bg-amber-950/60 border-b border-amber-500/30 px-4 py-2 text-xs text-amber-300 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>Vérifiez votre adresse email pour activer l'intégralité des alertes instantanées.</span>
          </div>
          <button
            onClick={() => {
              setPendingEmail(user?.email || '');
              setAuthView('VERIFY_EMAIL');
            }}
            className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-black text-[10px] whitespace-nowrap"
          >
            Vérifier maintenant
          </button>
        </div>
      )}

      {/* Top Application Header */}
      {!selectedMatch && currentTab !== 'admin' && (
        <Header
          isPremium={isPremium}
          alertCount={3}
          currentLang={currentLang}
          currentCurrency={currentCurrency}
          onOpenSearch={() => setShowSearchModal(true)}
          onOpenAlerts={() => setShowAlertsModal(true)}
          onOpenPremium={() => setShowPremiumModal(true)}
          onOpenAdmin={() => setCurrentTab('admin')}
          onChangeLang={(l) => setCurrentLang(l)}
          onChangeCurrency={(c) => setCurrentCurrency(c)}
        />
      )}

      {/* Main Screen Router */}
      <main className="flex-1">
        {selectedMatch ? (
          <MatchDetailView
            match={selectedMatch}
            isPremium={isPremium}
            lang={currentLang}
            onBack={() => setSelectedMatch(null)}
            onToggleFavorite={handleToggleFavorite}
            onOpenPremium={() => setShowPremiumModal(true)}
          />
        ) : (
          <>
            {/* TAB: HOME */}
            {currentTab === 'home' && (
              <HomeScreen
                onSelectMatch={(m) => setSelectedMatch(m)}
                onOpenPremium={() => setShowPremiumModal(true)}
                onOpenSearch={() => setShowSearchModal(true)}
                onOpenProposeMatch={() => setShowProposeMatchModal(true)}
                isPremium={isPremium}
                userFirstName={user?.firstName}
                userRole={user?.role}
              />
            )}

            {/* TAB: MATCHES */}
            {currentTab === 'matches' && (
              <div className="max-w-4xl mx-auto px-4 py-4 space-y-4 pb-28">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0F172A] border border-slate-800 p-4 rounded-2xl">
                  <div>
                    <h2 className="text-lg font-black text-white">Tous les Matchs Réels & Analyses</h2>
                    <p className="text-xs text-slate-400">Matchs officiels des 4 championnats (Serie A, LaLiga, Ligue 1, Premier League)</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowProposeMatchModal(true)}
                      className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#D4AF37] text-black font-black text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_15px_rgba(212,175,55,0.25)] hover:scale-105 transition-all"
                    >
                      <span className="text-sm font-bold">+</span>
                      <span>Proposer un match</span>
                    </button>
                    
                    <button
                      onClick={refreshMatches}
                      className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-smooth"
                      title="Actualiser"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${loadingMatches ? 'animate-spin text-[#D4AF37]' : ''}`} />
                    </button>
                    <span className="text-xs text-slate-400 font-mono hidden sm:inline">{matches.length} matchs</span>
                  </div>
                </div>

                {loadingMatches ? (
                  <div className="py-16 text-center text-slate-400 space-y-3">
                    <div className="w-8 h-8 border-2 border-[#FFD700] border-t-transparent rounded-full animate-spin mx-auto" />
                    <p className="text-xs">Chargement des rencontres réelles...</p>
                  </div>
                ) : matches.length === 0 ? (
                  <div className="py-16 text-center text-slate-400 bg-[#0F1E3D]/50 border border-slate-800 rounded-3xl p-6 space-y-3 shadow-xl">
                    <div className="p-3 rounded-2xl bg-[#070D1E] w-fit mx-auto border border-slate-700">
                      <Flame className="w-6 h-6 text-[#FFD700]" />
                    </div>
                    <p className="text-sm font-black text-white">
                      Les données football sont momentanément indisponibles.
                    </p>
                    <p className="text-xs text-slate-400 max-w-md mx-auto">
                      Vérifiez l'état de votre clé d'API (FOOTBALL_DATA_API_KEY ou API_FOOTBALL_KEY) dans les paramètres du serveur.
                    </p>
                    <button
                      onClick={refreshMatches}
                      className="px-4 py-2 rounded-xl bg-[#FFD700] text-black font-black text-xs hover:bg-[#F59E0B] transition-smooth inline-flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Actualiser le flux</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {matches.map((m) => (
                      <MatchCard
                        key={m.id}
                        match={m}
                        onClick={() => setSelectedMatch(m)}
                        onToggleFavorite={handleToggleFavorite}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB: LIVE */}
            {currentTab === 'live' && (
              <LiveCenterView
                liveMatches={liveMatches}
                onSelectMatch={(m) => setSelectedMatch(m)}
              />
            )}

            {/* TAB: HISTORY */}
            {currentTab === 'history' && (
              <PredictionsHistoryView />
            )}

            {/* TAB: PREMIUM */}
            {currentTab === 'premium' && (
              <div className="max-w-4xl mx-auto px-4 py-4 pb-28">
                <div className="bg-gradient-to-br from-[#0F1E3D] via-[#0B132B] to-[#070D1E] border border-[#FFD700]/50 rounded-3xl p-6 shadow-2xl space-y-6 text-center">
                  <div className="flex justify-center">
                    <DieselLogo variant="icon-only" size="lg" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl font-black">
                      Adhésions <span className="text-[#FFD700]">DIESEL ✖ VIP PRO</span>
                    </h2>
                    <p className="text-xs text-slate-300 max-w-md mx-auto">
                      Débloquez 100% des algorithmes prédictifs quantitatifs et des analyses de la matrice des 30 matchs.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowPremiumModal(true)}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#FFD700] via-[#F59E0B] to-[#D4AF37] hover:brightness-110 text-slate-950 font-black text-sm shadow-[0_0_20px_rgba(255,215,0,0.3)] transition-smooth"
                  >
                    Ouvrir la Grille des Tarifs & Devises
                  </button>
                </div>
              </div>
            )}

            {/* TAB: PROFILE */}
            {currentTab === 'profile' && (
              <ProfileView
                currentLang={currentLang}
                currentCurrency={currentCurrency}
                onChangeLang={(l) => setCurrentLang(l)}
                onChangeCurrency={(c) => setCurrentCurrency(c)}
                onOpenPremium={() => setShowPremiumModal(true)}
                onOpenAdmin={() => setCurrentTab('admin')}
              />
            )}

            {/* TAB: ADMIN */}
            {currentTab === 'admin' && (
              <AdminDashboard
                matches={matches}
                onBack={() => setCurrentTab('home')}
              />
            )}
          </>
        )}
      </main>

      {/* Bottom Navigation */}
      {!selectedMatch && currentTab !== 'admin' && (
        <Navigation
          currentTab={currentTab}
          onSelectTab={(tab) => setCurrentTab(tab)}
          lang={currentLang}
          isLiveActive={liveMatches.length > 0}
        />
      )}

      {/* Modals */}
      {showPremiumModal && (
        <PremiumModal
          isPremium={isPremium}
          currency={currentCurrency}
          onClose={() => setShowPremiumModal(false)}
          onActivate={handleActivatePlan}
        />
      )}

      {showSearchModal && (
        <SearchModal
          matches={matches}
          onClose={() => setShowSearchModal(false)}
          onSelectMatch={(m) => setSelectedMatch(m)}
          onOpenProposeMatch={() => {
            setShowSearchModal(false);
            setShowProposeMatchModal(true);
          }}
        />
      )}

      {showAlertsModal && (
        <AlertsModal
          onClose={() => setShowAlertsModal(false)}
          onSelectMatch={(m) => {
            setShowAlertsModal(false);
            setSelectedMatch(m);
          }}
        />
      )}

      {showProposeMatchModal && (
        <ProposeMatchModal
          isOpen={showProposeMatchModal}
          onClose={() => setShowProposeMatchModal(false)}
          onSelectMatch={(m) => {
            setShowProposeMatchModal(false);
            setSelectedMatch(m);
          }}
          currentUser={user}
          onOpenSubscription={() => {
            setShowProposeMatchModal(false);
            setShowPremiumModal(true);
          }}
        />
      )}


    </div>
  );
};

export function App() {
  return (
    <AuthProvider>
      <MainAppContent />
    </AuthProvider>
  );
}

export default App;
