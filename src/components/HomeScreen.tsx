import React, { useState, useEffect } from 'react';
import { FootballMatch, League, TimeFilter } from '../types/football';
import { MatchCard } from './MatchCard';
import { StandingsModal } from './StandingsModal';
import { footballApiClient, ProviderInfoResponse, validateFootballMatches } from '../services/footballApi';
import { Flame, Star, Activity, Clock, CheckCircle2, Trophy, Sparkles, Filter, ChevronRight, BellRing, RefreshCw, Calendar, ChevronLeft, Info, Globe, ShieldCheck } from 'lucide-react';

interface HomeScreenProps {
  onSelectMatch: (match: FootballMatch) => void;
  onOpenPremium: () => void;
  onOpenSearch: () => void;
  onOpenProposeMatch?: () => void;
  isPremium: boolean;
  userFirstName?: string;
  userRole?: string;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onSelectMatch,
  onOpenPremium,
  onOpenSearch,
  onOpenProposeMatch,
  isPremium,
  userFirstName,
  userRole
}) => {
  const [selectedCompetition, setSelectedCompetition] = useState<string>('ALL');
  const [activeFilter, setActiveFilter] = useState<TimeFilter>('ALL');
  
  // Date State in UTC (Dynamic current date - Zero hardcoded dates)
  const [selectedDate, setSelectedDate] = useState<string>(() => new Date().toISOString().split('T')[0]);
  const [userTimeZone, setUserTimeZone] = useState<string>('');

  const [matches, setMatches] = useState<FootballMatch[]>([]);
  const [competitions, setCompetitions] = useState<(League & { activeMatchesCount: number; liveMatchesCount: number })[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [favoriteMatchIds, setFavoriteMatchIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('diesel_fav_matches');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeStandingsLeague, setActiveStandingsLeague] = useState<{ id: string; name: string; flag: string } | null>(null);
  const [showProviderModal, setShowProviderModal] = useState<boolean>(false);
  const [providerInfo, setProviderInfo] = useState<ProviderInfoResponse | null>(null);
  const [liveGoalToast, setLiveGoalToast] = useState<{ title: string; desc: string } | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Helper date strings
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrowDateObj = new Date();
  tomorrowDateObj.setDate(tomorrowDateObj.getDate() + 1);
  const tomorrowStr = tomorrowDateObj.toISOString().split('T')[0];

  // Detect User TimeZone
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      setUserTimeZone(tz);
    } catch {
      setUserTimeZone('Europe/Paris');
    }
  }, []);

  // Fetch Provider Info
  useEffect(() => {
    footballApiClient.getProviderInfo().then(info => setProviderInfo(info));
  }, []);

  // Load competitions & real matches from real API
  const fetchFootballData = async (showSpinner = false) => {
    if (showSpinner) setIsRefreshing(true);
    try {
      const [comps, matchData] = await Promise.all([
        footballApiClient.getCompetitions(),
        footballApiClient.getMatches({
          competition: selectedCompetition,
          filter: activeFilter,
          date: selectedDate,
          favoriteIds: favoriteMatchIds
        })
      ]);
      setCompetitions(comps);
      
      // Strict data validation (id, homeTeam, awayTeam, status mandatory)
      const validatedMatches = validateFootballMatches(matchData);
      setMatches(validatedMatches.map(m => ({
        ...m,
        isUserFavorite: favoriteMatchIds.includes(m.id) || m.isUserFavorite
      })));
    } catch (e) {
      console.error('Erreur récupération des données réelles:', e);
    } finally {
      setLoading(false);
      if (showSpinner) setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchFootballData(true);
  }, [selectedCompetition, activeFilter, selectedDate]);

  // Real-time SSE Live Stream subscription for live score updates & events
  useEffect(() => {
    let eventSource: EventSource | null = null;
    try {
      eventSource = new EventSource('/api/football/live-stream');
      
      eventSource.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          if (payload.type === 'MATCH_UPDATE' && payload.match) {
            const updated = payload.match as FootballMatch;
            setMatches(prev => {
              const index = prev.findIndex(m => m.id === updated.id);
              if (index !== -1) {
                const next = [...prev];
                next[index] = { ...next[index], ...updated };
                return next;
              }
              return prev;
            });
          } else if (payload.type === 'GOAL_ALERT' && payload.notification) {
            setLiveGoalToast({
              title: `⚽ BUT ! ${payload.notification.homeTeamName} vs ${payload.notification.awayTeamName}`,
              desc: `${payload.notification.message} (${payload.notification.minute}')`
            });
          }
        } catch (err) {
          // ignore parse errors
        }
      };
    } catch (e) {
      console.warn('SSE connection error:', e);
    }

    return () => {
      if (eventSource) {
        eventSource.close();
      }
    };
  }, []);

  // Periodic auto-refresh every 15 seconds as a robust fallback
  useEffect(() => {
    const timer = setInterval(() => {
      fetchFootballData(false);
    }, 15000);

    return () => clearInterval(timer);
  }, [selectedCompetition, activeFilter, selectedDate, favoriteMatchIds]);

  // Toggle favorite match
  const handleToggleFavorite = (id: string) => {
    setFavoriteMatchIds(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      try {
        localStorage.setItem('diesel_fav_matches', JSON.stringify(next));
      } catch (e) {}
      return next;
    });
    setMatches(prev => prev.map(m => m.id === id ? { ...m, isUserFavorite: !m.isUserFavorite } : m));
  };

  // Date Navigation Helpers
  const changeDateByOffset = (days: number) => {
    const current = new Date(selectedDate);
    current.setDate(current.getDate() + days);
    const newDateStr = current.toISOString().split('T')[0];
    setSelectedDate(newDateStr);
  };

  const formatDateDisplay = (dateStr: string) => {
    try {
      const d = new Date(dateStr + 'T12:00:00Z');
      const formatted = d.toLocaleDateString('fr-FR', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
      if (dateStr === todayStr) return `${formatted} (Aujourd'hui)`;
      if (dateStr === tomorrowStr) return `${formatted} (Demain)`;
      return formatted;
    } catch {
      return dateStr;
    }
  };

  // 4 Main Official Championships
  const majorCompetitions = [
    { id: 'seriea', name: 'Serie A', flag: '🇮🇹', country: 'Italie', officialCode: 'SA' },
    { id: 'liga', name: 'LaLiga', flag: '🇪🇸', country: 'Espagne', officialCode: 'PD' },
    { id: 'l1', name: 'Ligue 1', flag: '🇫🇷', country: 'France', officialCode: 'FL1' },
    { id: 'pl', name: 'Premier League', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', country: 'Angleterre', officialCode: 'PL' }
  ];

  // Helper to sort matches: 1. Live -> 2. Scheduled (by kickoff time) -> 3. Finished
  const sortMatchesByOrder = (matchList: FootballMatch[]): FootballMatch[] => {
    return [...matchList].sort((a, b) => {
      const getWeight = (status: string) => {
        if (status === 'LIVE' || status === 'HALF_TIME') return 1;
        if (status === 'SCHEDULED') return 2;
        if (status === 'FINISHED') return 3;
        return 4;
      };
      const diff = getWeight(a.status) - getWeight(b.status);
      if (diff !== 0) return diff;
      return a.timestamp - b.timestamp;
    });
  };

  // Filter Counts
  const totalCount = matches.length;
  const liveCount = matches.filter(m => m.status === 'LIVE' || m.status === 'HALF_TIME').length;
  const upcomingCount = matches.filter(m => m.status === 'SCHEDULED').length;
  const finishedCount = matches.filter(m => m.status === 'FINISHED').length;
  const favCount = matches.filter(m => favoriteMatchIds.includes(m.id) || m.isUserFavorite).length;

  return (
    <div id="home-screen" className="max-w-4xl mx-auto px-4 py-4 space-y-6 pb-28">
      
      {/* Live Goal Alert Toast */}
      {liveGoalToast && (
        <div id="live-goal-toast" className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#070D1E] border border-[#FFD700] p-4 rounded-2xl shadow-2xl flex items-center gap-3 text-white animate-bounce max-w-sm w-full mx-4">
          <div className="p-2 rounded-xl bg-[#FFD700]/20 text-[#FFD700]">
            <BellRing className="w-5 h-5 animate-pulse" />
          </div>
          <div className="flex-1">
            <span className="font-black text-xs text-[#FFD700] block">{liveGoalToast.title}</span>
            <span className="text-xs text-slate-300 block">{liveGoalToast.desc}</span>
          </div>
          <button
            onClick={() => setLiveGoalToast(null)}
            className="text-slate-400 hover:text-white text-xs font-bold"
          >
            ✕
          </button>
        </div>
      )}

      {/* Real Data Integrity Header Bar */}
      <div id="api-status-bar" className="flex flex-wrap items-center justify-between gap-2 text-xs bg-[#0F1E3D]/90 p-3.5 rounded-2xl border border-slate-800 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400">Flux Officiel :</span>
              <strong className="text-white font-black text-xs">Football-Data.org API v4 & API-Football</strong>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">
              Fuseau : {userTimeZone || 'UTC'} • 4 Championnats réels
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="btn-verify-source"
            onClick={() => setShowProviderModal(true)}
            className="px-2.5 py-1 rounded-lg bg-[#070D1E] border border-slate-700 text-[#FFD700] hover:text-white font-bold text-[10px] flex items-center gap-1 transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#FFD700]" />
            <span>Vérification Source</span>
          </button>

          <button
            id="btn-refresh-matches"
            onClick={() => fetchFootballData(true)}
            className={`p-1.5 rounded-lg bg-[#070D1E] border border-slate-700 text-slate-300 hover:text-[#FFD700] transition-colors flex items-center gap-1 ${
              isRefreshing ? 'animate-spin text-[#FFD700]' : ''
            }`}
            title="Actualiser en direct"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>

          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${
            userRole === 'ADMIN'
              ? 'bg-[#FFD700] text-slate-950 shadow-sm'
              : isPremium
              ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950'
              : 'bg-slate-800 text-slate-300'
          }`}>
            {userRole === 'ADMIN' ? '👑 ADMIN' : isPremium ? '⭐ VIP PRO' : '👤 GRATUIT'}
          </span>
        </div>
      </div>

      {/* PROPOSE MATCH PROMINENT ACTION CARD */}
      <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] border border-[#D4AF37]/40 rounded-2xl p-4 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] flex-shrink-0 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="text-xs font-black text-white uppercase tracking-wider">
                Recherche & Analyse Directe
              </span>
              <span className="px-1.5 py-0.2 rounded bg-[#D4AF37]/20 text-[#D4AF37] text-[9px] font-bold">
                API Officielle
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Proposez une affiche de Serie A, LaLiga, Ligue 1 ou Premier League pour lancer l'algorithme DIESEL ✖.
            </p>
          </div>
        </div>

        <button
          id="btn-propose-match-home"
          onClick={onOpenProposeMatch}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#D4AF37] text-black font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.35)] hover:scale-105 active:scale-95 flex-shrink-0"
        >
          <span className="text-base font-bold leading-none">+</span>
          <span>PROPOSER UNE RENCONTRE</span>
        </button>
      </div>

      {/* ========================================== */}
      {/* SECTION: SÉLECTEUR DE DATE DYNAMIQUE       */}
      {/* ========================================== */}
      <div id="date-selector" className="bg-gradient-to-r from-[#0F1E3D] to-[#0B132B] border border-slate-800 rounded-2xl p-3 shadow-lg flex items-center justify-between gap-2">
        <button
          id="btn-date-prev"
          onClick={() => changeDateByOffset(-1)}
          className="p-2 rounded-xl bg-[#070D1E] hover:bg-[#162A54] text-slate-300 hover:text-white border border-slate-700 transition-colors flex items-center gap-1 text-xs font-bold"
          title="Jour précédent"
        >
          <ChevronLeft className="w-4 h-4 text-[#FFD700]" />
          <span className="hidden sm:inline">Précédent</span>
        </button>

        <div className="flex items-center gap-2 text-center">
          <Calendar className="w-4 h-4 text-[#FFD700]" />
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
              Matchs de la journée
            </span>
            <span className="font-black text-xs sm:text-sm text-white capitalize">
              {formatDateDisplay(selectedDate)}
            </span>
          </div>
        </div>

        <button
          id="btn-date-next"
          onClick={() => changeDateByOffset(1)}
          className="p-2 rounded-xl bg-[#070D1E] hover:bg-[#162A54] text-slate-300 hover:text-white border border-slate-700 transition-colors flex items-center gap-1 text-xs font-bold"
          title="Jour suivant"
        >
          <span className="hidden sm:inline">Suivant</span>
          <ChevronRight className="w-4 h-4 text-[#FFD700]" />
        </button>
      </div>

      {/* VIP Hero Banner */}
      {!isPremium && (
        <div
          id="vip-promo-banner"
          onClick={onOpenPremium}
          className="bg-gradient-to-r from-[#0F1E3D] via-[#0B132B] to-[#1A1028] border border-[#FFD700]/50 rounded-3xl p-5 shadow-2xl cursor-pointer hover:border-[#FFD700] transition-smooth relative overflow-hidden group"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#FFD700] to-[#F59E0B] text-slate-950 font-black text-[10px]">
                  DIESEL ✖ VIP PRO
                </span>
                <span className="text-xs text-emerald-400 font-bold">78% Win Rate Certifié</span>
              </div>
              <h3 className="font-black text-base md:text-lg text-white">
                Débloquez l'IA Prédictive & le Radar Value Bet
              </h3>
              <p className="text-xs text-slate-300">
                Matrices 30 matchs, scores probables HT/FT et alertes de cotes en temps réel sur les 4 grands championnats.
              </p>
            </div>

            <div className="hidden sm:flex flex-col items-center justify-center px-4 py-3 rounded-2xl bg-[#FFD700]/10 border border-[#FFD700]/40 text-[#FFD700] font-black text-xs group-hover:scale-105 transition-smooth flex-shrink-0">
              <span>OBTENIR</span>
              <span>LE PASS</span>
            </div>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* SECTION PRINCIPALE : # MATCHS             */}
      {/* ========================================== */}
      <div id="section-matchs" className="space-y-4">
        
        {/* Titre Principal de Section */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-2 h-5 rounded-full bg-[#FFD700]" />
            <h1 className="font-black text-lg sm:text-xl text-white tracking-wider uppercase">
              # MATCHS
            </h1>
          </div>

          <div className="text-xs text-slate-400 font-mono">
            {totalCount} rencontre{totalCount > 1 ? 's' : ''} réelle{totalCount > 1 ? 's' : ''}
          </div>
        </div>

        {/* 1. FILTRE PAR CHAMPIONNAT : Tous | Serie A | LaLiga | Ligue 1 | Premier League */}
        <div className="space-y-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Championnats
          </span>
          <div id="league-filters" className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none">
            {/* Tous */}
            <button
              id="filter-league-all"
              onClick={() => setSelectedCompetition('ALL')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-smooth ${
                selectedCompetition === 'ALL'
                  ? 'bg-gradient-to-r from-[#FFD700] to-[#F59E0B] text-slate-950 font-black shadow-md'
                  : 'bg-[#0F1E3D] text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              Tous les championnats
            </button>

            {/* 4 Major Leagues */}
            {majorCompetitions.map(comp => {
              const isSelected = selectedCompetition === comp.id;
              const compMatchCount = matches.filter(m => m.league.id === comp.id || m.league.officialCode === comp.officialCode).length;

              return (
                <button
                  key={comp.id}
                  id={`filter-league-${comp.id}`}
                  onClick={() => setSelectedCompetition(isSelected ? 'ALL' : comp.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-smooth flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#FFD700] to-[#F59E0B] text-slate-950 font-black shadow-md'
                      : 'bg-[#0F1E3D] text-slate-300 hover:text-white border border-slate-800'
                  }`}
                >
                  <span>{comp.flag}</span>
                  <span>{comp.name}</span>
                  {compMatchCount > 0 && (
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isSelected ? 'bg-slate-950/30 text-slate-950' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {compMatchCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. FILTRE PAR STATUT : Tous | Live | À venir | Terminés */}
        <div className="space-y-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Statut des matchs
          </span>
          <div id="status-filters" className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none">
            {/* Tous */}
            <button
              id="filter-status-all"
              onClick={() => setActiveFilter('ALL')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-smooth ${
                activeFilter === 'ALL'
                  ? 'bg-gradient-to-r from-[#FFD700] to-[#F59E0B] text-slate-950 font-black shadow-md'
                  : 'bg-[#0F1E3D] text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              Tous ({totalCount})
            </button>

            {/* Live */}
            <button
              id="filter-status-live"
              onClick={() => setActiveFilter('LIVE')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-smooth flex items-center gap-1.5 ${
                activeFilter === 'LIVE'
                  ? 'bg-rose-600 text-white font-black shadow-md animate-pulse'
                  : 'bg-[#0F1E3D] text-rose-400 hover:text-white border border-rose-900/50'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
              <span>Live ({liveCount})</span>
            </button>

            {/* À venir */}
            <button
              id="filter-status-upcoming"
              onClick={() => setActiveFilter('UPCOMING')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-smooth flex items-center gap-1 ${
                activeFilter === 'UPCOMING'
                  ? 'bg-gradient-to-r from-[#FFD700] to-[#F59E0B] text-slate-950 font-black shadow-md'
                  : 'bg-[#0F1E3D] text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              <Clock className="w-3 h-3 text-[#FFD700]" />
              <span>À venir ({upcomingCount})</span>
            </button>

            {/* Terminés */}
            <button
              id="filter-status-finished"
              onClick={() => setActiveFilter('FINISHED')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-smooth flex items-center gap-1 ${
                activeFilter === 'FINISHED'
                  ? 'bg-emerald-600 text-white font-black shadow-md'
                  : 'bg-[#0F1E3D] text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              <span>Terminés ({finishedCount})</span>
            </button>

            {/* Favoris */}
            <button
              id="filter-status-favorites"
              onClick={() => setActiveFilter('FAVORITES')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-smooth flex items-center gap-1 ${
                activeFilter === 'FAVORITES'
                  ? 'bg-[#FFD700] text-slate-950 font-black shadow-md'
                  : 'bg-[#0F1E3D] text-amber-300 hover:text-white border border-amber-500/30'
              }`}
            >
              <Star className="w-3 h-3 fill-[#FFD700] text-[#FFD700]" />
              <span>Mes Favoris ({favCount})</span>
            </button>
          </div>
        </div>

      </div>

      {/* ========================================== */}
      {/* SECTION: AFFICHAGE DES 4 CHAMPIONNATS     */}
      {/* ========================================== */}
      {loading ? (
        <div id="matches-loading" className="py-16 text-center text-slate-400 space-y-3">
          <div className="w-8 h-8 border-2 border-[#FFD700] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs">Interrogation en direct des 4 championnats officiels...</p>
        </div>
      ) : (
        <div id="leagues-container" className="space-y-8">
          {majorCompetitions
            .filter(comp => selectedCompetition === 'ALL' || selectedCompetition === comp.id)
            .map(comp => {
              // Get real matches for this league
              const compMatches = matches.filter(
                m => m.league.id === comp.id || m.league.officialCode === comp.officialCode
              );

              // Sort matches according to prompt: 1. Live -> 2. Upcoming (sorted by time) -> 3. Finished
              const sortedMatches = sortMatchesByOrder(compMatches);

              return (
                <div
                  key={comp.id}
                  id={`section-league-${comp.id}`}
                  className="space-y-3 bg-[#0F1E3D]/40 border border-slate-800/80 rounded-3xl p-4 sm:p-5"
                >
                  {/* League Section Header */}
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">{comp.flag}</span>
                      <div>
                        <h3 className="font-black text-base sm:text-lg text-white tracking-wide">
                          {comp.name}
                        </h3>
                        <span className="text-xs text-slate-400 font-medium">
                          {comp.country} • Code officiel : {comp.officialCode}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[#070D1E] border border-slate-800 text-slate-300 font-bold">
                        {sortedMatches.length} match{sortedMatches.length > 1 ? 's' : ''}
                      </span>

                      <button
                        onClick={() => setActiveStandingsLeague({ id: comp.id, name: comp.name, flag: comp.flag })}
                        className="px-2.5 py-1 rounded-lg bg-[#070D1E] hover:bg-[#162A54] border border-slate-700 text-[#FFD700] hover:text-white font-bold text-xs transition-colors flex items-center gap-1"
                        title="Voir le classement officiel"
                      >
                        <Trophy className="w-3 h-3" />
                        <span className="hidden sm:inline">Classement</span>
                      </button>
                    </div>
                  </div>

                  {/* League Matches Grid or Empty State */}
                  {sortedMatches.length === 0 ? (
                    <div className="py-8 text-center bg-[#070D1E]/60 border border-slate-800/60 rounded-2xl p-4 space-y-2">
                      <p className="text-sm font-semibold text-slate-400">
                        Aucun match disponible.
                      </p>
                      <p className="text-xs text-slate-500">
                        Aucune rencontre officielle enregistrée pour {comp.name} sous ce filtre / cette date.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                      {sortedMatches.map(match => (
                        <MatchCard
                          key={match.id}
                          match={match}
                          onClick={() => onSelectMatch(match)}
                          onToggleFavorite={handleToggleFavorite}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      )}

      {/* Standings Modal Drawer */}
      {activeStandingsLeague && (
        <StandingsModal
          competitionId={activeStandingsLeague.id}
          competitionName={activeStandingsLeague.name}
          countryFlag={activeStandingsLeague.flag}
          onClose={() => setActiveStandingsLeague(null)}
        />
      )}

      {/* API Source & Verification Modal */}
      {showProviderModal && (
        <div id="modal-provider-info" className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0F1E3D] border border-[#FFD700]/50 rounded-3xl max-w-lg w-full p-6 text-white space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-6 h-6 text-[#FFD700]" />
                <div>
                  <h3 className="font-black text-sm">Source & Intégrité des Données</h3>
                  <span className="text-[10px] text-slate-400">Flux Football Réel Vérifié</span>
                </div>
              </div>
              <button
                onClick={() => setShowProviderModal(false)}
                className="text-slate-400 hover:text-white font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="p-3 rounded-2xl bg-[#070D1E] border border-slate-800 space-y-1.5">
                <span className="text-slate-400 text-[10px] font-bold uppercase block">Fournisseurs API Officiels</span>
                <span className="text-white font-black text-sm">Football-Data.org API v4 & API-Football v3</span>
                <span className="text-[10px] text-slate-400 block">Documentation : https://www.football-data.org/documentation/api</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-xl bg-[#070D1E] border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">4 Championnats</span>
                  <span className="font-mono text-xs text-[#FFD700] font-bold">SA, PD, FL1, PL</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#070D1E] border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Actualisation Direct</span>
                  <span className="font-mono text-xs text-emerald-400 font-bold">Temps Réel (SSE + 15s)</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-[11px]">
                ✓ <strong>Zéro Simulation</strong> : Aucun faux match ni résultat fictif n'est généré. Tous les scores et calendriers proviennent des sources officielles.
              </div>
            </div>

            <button
              onClick={() => setShowProviderModal(false)}
              className="w-full py-2.5 rounded-xl bg-[#FFD700] text-black font-black text-xs hover:bg-[#F59E0B] transition-smooth"
            >
              Compris
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
