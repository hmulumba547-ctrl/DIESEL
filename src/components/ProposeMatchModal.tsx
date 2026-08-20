import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Search,
  Sparkles,
  ArrowRightLeft,
  Calendar,
  Trophy,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Shield,
  Zap,
  Radio,
  History,
  Info,
  ChevronRight,
  ExternalLink,
  Crown
} from 'lucide-react';
import { FootballMatch, Team, UserProposedMatchRequest } from '../types/football';
import { footballApiClient } from '../services/footballApi';

interface ProposeMatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMatch: (match: FootballMatch) => void;
  currentUser?: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: 'FREE' | 'PREMIUM' | 'ADMIN';
  } | null;
  onOpenSubscription?: () => void;
}

const POPULAR_MATCHES_PRESETS = [
  { home: 'Real Madrid', away: 'FC Barcelona', comp: 'LALIGA', label: 'El Clásico' },
  { home: 'Arsenal FC', away: 'Chelsea FC', comp: 'PREMIER_LEAGUE', label: 'London Derby' },
  { home: 'Paris Saint-Germain', away: 'Olympique de Marseille', comp: 'LIGUE_1', label: 'Le Classique' },
  { home: 'Inter Milan', away: 'Juventus FC', comp: 'SERIE_A', label: 'Derby d’Italia' },
  { home: 'Liverpool FC', away: 'Manchester City', comp: 'PREMIER_LEAGUE', label: 'Premier League Clash' },
  { home: 'AC Milan', away: 'Inter Milan', comp: 'SERIE_A', label: 'Derby della Madonnina' },
];

export const ProposeMatchModal: React.FC<ProposeMatchModalProps> = ({
  isOpen,
  onClose,
  onSelectMatch,
  currentUser,
  onOpenSubscription
}) => {
  const [activeTab, setActiveTab] = useState<'search' | 'history'>('search');

  // Form State
  const [homeTeam, setHomeTeam] = useState('');
  const [awayTeam, setAwayTeam] = useState('');
  const [competition, setCompetition] = useState('ALL');
  const [matchDate, setMatchDate] = useState('');
  const [dateShortcut, setDateShortcut] = useState<'any' | 'today' | 'tomorrow' | 'custom'>('any');

  // Autocomplete Suggestions
  const [homeSuggestions, setHomeSuggestions] = useState<Team[]>([]);
  const [awaySuggestions, setAwaySuggestions] = useState<Team[]>([]);
  const [showHomeSuggestions, setShowHomeSuggestions] = useState(false);
  const [showAwaySuggestions, setShowAwaySuggestions] = useState(false);

  // Verification & Match Result State
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{
    success: boolean;
    found: boolean;
    match?: FootballMatch;
    availableMatches?: FootballMatch[];
    message?: string;
  } | null>(null);

  // History State
  const [requestHistory, setRequestHistory] = useState<UserProposedMatchRequest[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);

  const homeInputRef = useRef<HTMLInputElement>(null);
  const awayInputRef = useRef<HTMLInputElement>(null);

  // Initialize date helpers
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrowStr = tomorrowDate.toISOString().split('T')[0];

  // Fetch Autocomplete Suggestions for Home Team
  useEffect(() => {
    if (homeTeam.trim().length >= 2) {
      footballApiClient.searchTeams(homeTeam, competition).then((teams) => {
        setHomeSuggestions(teams);
      });
    } else {
      setHomeSuggestions([]);
    }
  }, [homeTeam, competition]);

  // Fetch Autocomplete Suggestions for Away Team
  useEffect(() => {
    if (awayTeam.trim().length >= 2) {
      footballApiClient.searchTeams(awayTeam, competition).then((teams) => {
        setAwaySuggestions(teams);
      });
    } else {
      setAwaySuggestions([]);
    }
  }, [awayTeam, competition]);

  // Load User Request History when opening modal or switching tabs
  const loadHistory = async () => {
    setIsLoadingHistory(true);
    try {
      const history = await footballApiClient.getUserAnalysisRequests(currentUser?.id);
      setRequestHistory(history);
    } catch (e) {
      console.warn('Error loading history:', e);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadHistory();
    }
  }, [isOpen, currentUser]);

  if (!isOpen) return null;

  // Handle Swap Teams
  const handleSwapTeams = () => {
    const temp = homeTeam;
    setHomeTeam(awayTeam);
    setAwayTeam(temp);
    setVerificationResult(null);
  };

  // Quick Preset Selection
  const handleSelectPreset = (preset: typeof POPULAR_MATCHES_PRESETS[0]) => {
    setHomeTeam(preset.home);
    setAwayTeam(preset.away);
    setCompetition(preset.comp);
    setVerificationResult(null);
  };

  // Date Shortcut Handling
  const handleDateShortcut = (type: 'any' | 'today' | 'tomorrow' | 'custom') => {
    setDateShortcut(type);
    if (type === 'any') setMatchDate('');
    if (type === 'today') setMatchDate(todayStr);
    if (type === 'tomorrow') setMatchDate(tomorrowStr);
  };

  // Submit Search & Verification to Official API Backend
  const handleVerifyMatch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!homeTeam.trim() || !awayTeam.trim()) {
      setVerificationResult({
        success: false,
        found: false,
        message: 'Veuillez renseigner le nom de l\'équipe domicile et de l\'équipe extérieure.'
      });
      return;
    }

    setIsVerifying(true);
    setVerificationResult(null);

    try {
      const result = await footballApiClient.verifyAndFindMatch({
        homeTeamName: homeTeam.trim(),
        awayTeamName: awayTeam.trim(),
        competition: competition !== 'ALL' ? competition : undefined,
        date: matchDate || undefined
      });

      setVerificationResult(result);
    } catch (err) {
      setVerificationResult({
        success: false,
        found: false,
        message: "Cette rencontre n'a pas été trouvée dans les données disponibles."
      });
    } finally {
      setIsVerifying(false);
    }
  };

  // Launch Analysis on Confirmed Real Match
  const handleLaunchAnalysis = async (match: FootballMatch) => {
    // Record the request in user history & admin metrics
    try {
      await footballApiClient.recordAnalysisRequest({
        userId: currentUser?.id,
        userEmail: currentUser?.email,
        userName: currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Utilisateur DIESEL',
        matchId: match.id,
        homeTeamName: match.homeTeam.name,
        awayTeamName: match.awayTeam.name,
        competitionName: match.league.name,
        competitionCode: match.league.officialCode,
        matchDate: match.date || match.matchDateTime?.split('T')[0],
        matchDateTime: match.kickoffTime || match.matchDateTime,
        matchStatus: match.status,
        planType: currentUser?.role === 'PREMIUM' || currentUser?.role === 'ADMIN' ? 'PREMIUM' : 'FREE'
      });
    } catch (e) {
      console.warn('Record request failed (silent):', e);
    }

    onSelectMatch(match);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0F172A] border border-[#D4AF37]/30 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] text-slate-100 overflow-hidden my-8">
        
        {/* Decorative Top Gradient Line */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#D4AF37] via-amber-200 to-[#D4AF37]" />

        {/* Modal Header */}
        <div className="p-6 pb-4 border-b border-slate-800 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.15)]">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[10px] font-black tracking-widest uppercase border border-[#D4AF37]/40">
                  MOTEUR DIESEL ✖
                </span>
                <span className="text-[10px] font-semibold text-slate-400">
                  Données API Réelles
                </span>
              </div>
              <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2 mt-0.5">
                <span>PROPOSER UNE RENCONTRE</span>
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-slate-800 bg-[#0B1120]/60 px-6">
          <button
            onClick={() => setActiveTab('search')}
            className={`py-3 px-4 text-xs font-black tracking-wider uppercase flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'search'
                ? 'border-[#D4AF37] text-[#D4AF37]'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>Rechercher & Analyser</span>
          </button>
          <button
            onClick={() => {
              setActiveTab('history');
              loadHistory();
            }}
            className={`py-3 px-4 text-xs font-black tracking-wider uppercase flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'history'
                ? 'border-[#D4AF37] text-[#D4AF37]'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Historique ({requestHistory.length})</span>
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {activeTab === 'search' ? (
            <>
              {/* Informative Banner */}
              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 flex items-start gap-3">
                <Shield className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <span className="font-bold text-white">Vérification officielle stricte : </span>
                  Seules les rencontres réellement programmées ou disputées dans les championnats officiels sont analysées par l'algorithme DIESEL ✖.
                </div>
              </div>

              {/* Quick Presets */}
              <div className="space-y-2">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Affiches populaires :</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {POPULAR_MATCHES_PRESETS.map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectPreset(p)}
                      className="px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 hover:border-[#D4AF37]/50 text-slate-200 hover:text-[#D4AF37] text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm"
                    >
                      <span>{p.label}</span>
                      <span className="text-[10px] text-slate-500">({p.home.split(' ')[0]} - {p.away.split(' ')[0]})</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Match Proposal Form */}
              <form onSubmit={handleVerifyMatch} className="space-y-4">
                
                {/* Home vs Away Interactive Inputs */}
                <div className="relative bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-4">
                  
                  {/* Home Team Input */}
                  <div className="relative">
                    <label className="block text-[11px] font-black text-slate-400 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                      <span>Équipe Domicile (Home)</span>
                      <span className="text-[10px] text-[#D4AF37] font-semibold">Autocomplétion active</span>
                    </label>
                    <div className="relative">
                      <input
                        ref={homeInputRef}
                        type="text"
                        value={homeTeam}
                        onChange={(e) => {
                          setHomeTeam(e.target.value);
                          setShowHomeSuggestions(true);
                          setVerificationResult(null);
                        }}
                        onFocus={() => setShowHomeSuggestions(true)}
                        placeholder="Ex: Arsenal, Real Madrid, Paris SG, Inter..."
                        className="w-full bg-[#0B1120] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all font-medium"
                      />
                      {homeTeam && (
                        <button
                          type="button"
                          onClick={() => {
                            setHomeTeam('');
                            setHomeSuggestions([]);
                          }}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {/* Autocomplete Dropdown Home */}
                    {showHomeSuggestions && homeSuggestions.length > 0 && (
                      <div className="absolute z-30 w-full mt-1 bg-[#0F172A] border border-slate-700 rounded-xl shadow-2xl overflow-hidden max-h-48 overflow-y-auto">
                        {homeSuggestions.map((t) => (
                          <div
                            key={t.id}
                            onClick={() => {
                              setHomeTeam(t.name);
                              setShowHomeSuggestions(false);
                            }}
                            className="px-3 py-2 hover:bg-slate-800/80 cursor-pointer flex items-center justify-between text-xs border-b border-slate-800/50 last:border-0 transition-all"
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className="w-3 h-3 rounded-full flex-shrink-0"
                                style={{ backgroundColor: t.logoColor || '#D4AF37' }}
                              />
                              <span className="font-bold text-white">{t.name}</span>
                              {t.code && <span className="text-[10px] text-slate-500 font-mono">[{t.code}]</span>}
                            </div>
                            <span className="text-[10px] text-slate-400">{t.country}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Swap Button Divider */}
                  <div className="flex items-center justify-center my-1">
                    <button
                      type="button"
                      onClick={handleSwapTeams}
                      title="Inverser Domicile / Extérieur"
                      className="p-2 rounded-xl bg-slate-800 hover:bg-[#D4AF37]/20 border border-slate-700 hover:border-[#D4AF37] text-slate-300 hover:text-[#D4AF37] transition-all flex items-center gap-2 text-xs font-bold shadow-md"
                    >
                      <ArrowRightLeft className="w-3.5 h-3.5" />
                      <span className="text-[10px] uppercase tracking-wider">Inverser</span>
                    </button>
                  </div>

                  {/* Away Team Input */}
                  <div className="relative">
                    <label className="block text-[11px] font-black text-slate-400 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                      <span>Équipe Extérieure (Away)</span>
                      <span className="text-[10px] text-[#D4AF37] font-semibold">Autocomplétion active</span>
                    </label>
                    <div className="relative">
                      <input
                        ref={awayInputRef}
                        type="text"
                        value={awayTeam}
                        onChange={(e) => {
                          setAwayTeam(e.target.value);
                          setShowAwaySuggestions(true);
                          setVerificationResult(null);
                        }}
                        onFocus={() => setShowAwaySuggestions(true)}
                        placeholder="Ex: Chelsea, FC Barcelona, Marseille, Juventus..."
                        className="w-full bg-[#0B1120] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all font-medium"
                      />
                      {awayTeam && (
                        <button
                          type="button"
                          onClick={() => {
                            setAwayTeam('');
                            setAwaySuggestions([]);
                          }}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {/* Autocomplete Dropdown Away */}
                    {showAwaySuggestions && awaySuggestions.length > 0 && (
                      <div className="absolute z-30 w-full mt-1 bg-[#0F172A] border border-slate-700 rounded-xl shadow-2xl overflow-hidden max-h-48 overflow-y-auto">
                        {awaySuggestions.map((t) => (
                          <div
                            key={t.id}
                            onClick={() => {
                              setAwayTeam(t.name);
                              setShowAwaySuggestions(false);
                            }}
                            className="px-3 py-2 hover:bg-slate-800/80 cursor-pointer flex items-center justify-between text-xs border-b border-slate-800/50 last:border-0 transition-all"
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className="w-3 h-3 rounded-full flex-shrink-0"
                                style={{ backgroundColor: t.logoColor || '#D4AF37' }}
                              />
                              <span className="font-bold text-white">{t.name}</span>
                              {t.code && <span className="text-[10px] text-slate-500 font-mono">[{t.code}]</span>}
                            </div>
                            <span className="text-[10px] text-slate-400">{t.country}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Competition and Date Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Competition Selector */}
                  <div>
                    <label className="block text-[11px] font-black text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                      <Trophy className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Compétition</span>
                    </label>
                    <select
                      value={competition}
                      onChange={(e) => setCompetition(e.target.value)}
                      className="w-full bg-[#0B1120] border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37] transition-all font-semibold"
                    >
                      <option value="ALL">Toutes les compétitions (Auto-détection)</option>
                      <option value="SERIE_A">🇮🇹 Serie A (Italie)</option>
                      <option value="LALIGA">🇪🇸 LaLiga (Espagne)</option>
                      <option value="LIGUE_1">🇫🇷 Ligue 1 (France)</option>
                      <option value="PREMIER_LEAGUE">🏴 Premier League (Angleterre)</option>
                      <option value="CHAMPIONS_LEAGUE">🇪🇺 Ligue des Champions</option>
                      <option value="BUNDESLIGA">🇩🇪 Bundesliga (Allemagne)</option>
                    </select>
                  </div>

                  {/* Date Filter */}
                  <div>
                    <label className="block text-[11px] font-black text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Date du match (optionnel)</span>
                    </label>
                    <div className="flex gap-1 mb-1.5">
                      <button
                        type="button"
                        onClick={() => handleDateShortcut('any')}
                        className={`flex-1 py-1 text-[10px] font-bold rounded-lg transition-all ${
                          dateShortcut === 'any'
                            ? 'bg-[#D4AF37] text-black'
                            : 'bg-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        Indifférent
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDateShortcut('today')}
                        className={`flex-1 py-1 text-[10px] font-bold rounded-lg transition-all ${
                          dateShortcut === 'today'
                            ? 'bg-[#D4AF37] text-black'
                            : 'bg-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        Aujourd'hui
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDateShortcut('tomorrow')}
                        className={`flex-1 py-1 text-[10px] font-bold rounded-lg transition-all ${
                          dateShortcut === 'tomorrow'
                            ? 'bg-[#D4AF37] text-black'
                            : 'bg-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        Demain
                      </button>
                    </div>
                    {dateShortcut === 'custom' || matchDate ? (
                      <input
                        type="date"
                        value={matchDate}
                        onChange={(e) => {
                          setMatchDate(e.target.value);
                          setDateShortcut('custom');
                        }}
                        className="w-full bg-[#0B1120] border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    ) : null}
                  </div>
                </div>

                {/* Submit Verification Button */}
                <button
                  type="submit"
                  disabled={isVerifying || !homeTeam.trim() || !awayTeam.trim()}
                  className={`w-full py-3.5 rounded-2xl font-black text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-xl ${
                    isVerifying || !homeTeam.trim() || !awayTeam.trim()
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                      : 'bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#D4AF37] text-black hover:opacity-95 shadow-[0_0_25px_rgba(212,175,55,0.3)] hover:scale-[1.01]'
                  }`}
                >
                  {isVerifying ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>Vérification auprès de l'API Football en direct...</span>
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4" />
                      <span>Vérifier l'existence et Analyser la rencontre</span>
                    </>
                  )}
                </button>
              </form>

              {/* Verification Results Section */}
              {verificationResult && (
                <div className="pt-2">
                  {!verificationResult.found ? (
                    // Error: Match Not Found in Real Data
                    <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-500/50 text-rose-200 text-xs space-y-2 animate-in fade-in">
                      <div className="flex items-center gap-2 font-black text-rose-400 text-sm">
                        <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                        <span>Rencontre introuvable dans les données officielles</span>
                      </div>
                      <p className="text-rose-300 leading-relaxed font-medium">
                        {verificationResult.message || "Cette rencontre n'a pas été trouvée dans les données disponibles."}
                      </p>
                      <div className="pt-2 border-t border-rose-500/20 text-[11px] text-slate-400 flex items-center gap-2">
                        <Info className="w-3.5 h-3.5 text-rose-400" />
                        <span>Règle DIESEL ✖ : Aucune rencontre simulée ou fictive n'est autorisée. Vérifiez l'orthographe ou le calendrier officiel.</span>
                      </div>
                    </div>
                  ) : verificationResult.match ? (
                    // Success: Real Match Confirmed!
                    <div className="p-4 rounded-2xl bg-emerald-950/30 border border-[#D4AF37]/50 text-white space-y-4 shadow-[0_0_30px_rgba(212,175,55,0.1)] animate-in fade-in">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                          <span className="text-xs font-black uppercase tracking-wider text-emerald-400">
                            Rencontre Officielle Validée
                          </span>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-[10px] text-slate-300 font-mono">
                          ID: {verificationResult.match.id}
                        </span>
                      </div>

                      {/* Match Preview Card */}
                      <div className="bg-[#0B1120] border border-slate-800 rounded-xl p-3.5 space-y-3">
                        <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800/80 pb-2">
                          <span className="font-bold text-white flex items-center gap-1.5">
                            <Trophy className="w-3.5 h-3.5 text-[#D4AF37]" />
                            {verificationResult.match.league.name}
                          </span>
                          <div className="flex items-center gap-2 font-mono text-[11px]">
                            <Calendar className="w-3 h-3 text-slate-400" />
                            <span>{verificationResult.match.date || verificationResult.match.matchDateTime} {verificationResult.match.kickoffTime ? `à ${verificationResult.match.kickoffTime}` : ''}</span>
                          </div>
                        </div>

                        {/* Teams & Score */}
                        <div className="flex items-center justify-between py-1">
                          <div className="flex-1 text-center font-black text-sm text-white">
                            {verificationResult.match.homeTeam.name}
                          </div>

                          <div className="px-3 flex flex-col items-center">
                            {verificationResult.match.status === 'LIVE' || verificationResult.match.status === 'HALF_TIME' ? (
                              <div className="flex flex-col items-center">
                                <span className="px-2 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-400 text-[10px] font-black uppercase animate-pulse flex items-center gap-1">
                                  <Radio className="w-2.5 h-2.5" />
                                  LIVE {verificationResult.match.liveState?.minute ?? 45}'
                                </span>
                                <span className="text-base font-black text-rose-400 font-mono mt-0.5">
                                  {verificationResult.match.liveState ? `${verificationResult.match.liveState.homeScore} - ${verificationResult.match.liveState.awayScore}` : (verificationResult.match.score || '0 - 0')}
                                </span>
                              </div>
                            ) : verificationResult.match.status === 'FINISHED' ? (
                              <div className="flex flex-col items-center">
                                <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 text-[9px] font-bold uppercase">
                                  TERMINÉ
                                </span>
                                <span className="text-base font-black text-white font-mono mt-0.5">
                                  {verificationResult.match.finalScore || verificationResult.match.score || 'Terminé'}
                                </span>
                              </div>
                            ) : (
                              <span className="px-2.5 py-1 rounded-xl bg-slate-800/80 text-[#D4AF37] text-xs font-black font-mono">
                                VS
                              </span>
                            )}
                          </div>

                          <div className="flex-1 text-center font-black text-sm text-white">
                            {verificationResult.match.awayTeam.name}
                          </div>
                        </div>

                        {/* Odds Preview */}
                        <div className="grid grid-cols-3 gap-2 pt-1 border-t border-slate-800/60 text-center">
                          <div className="bg-slate-900/90 rounded-lg p-1.5">
                            <span className="text-[9px] text-slate-400 block font-bold">1 (Dom)</span>
                            <span className="text-xs font-mono font-black text-[#D4AF37]">
                              {verificationResult.match.odds?.find(o => o.selection === 'HOME')?.currentOdds?.toFixed(2) ?? '1.85'}
                            </span>
                          </div>
                          <div className="bg-slate-900/90 rounded-lg p-1.5">
                            <span className="text-[9px] text-slate-400 block font-bold">N (Nul)</span>
                            <span className="text-xs font-mono font-black text-[#D4AF37]">
                              {verificationResult.match.odds?.find(o => o.selection === 'DRAW')?.currentOdds?.toFixed(2) ?? '3.40'}
                            </span>
                          </div>
                          <div className="bg-slate-900/90 rounded-lg p-1.5">
                            <span className="text-[9px] text-slate-400 block font-bold">2 (Ext)</span>
                            <span className="text-xs font-mono font-black text-[#D4AF37]">
                              {verificationResult.match.odds?.find(o => o.selection === 'AWAY')?.currentOdds?.toFixed(2) ?? '4.20'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Action Button */}
                      <button
                        onClick={() => handleLaunchAnalysis(verificationResult.match!)}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#D4AF37] text-black font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:scale-[1.01]"
                      >
                        <Zap className="w-4 h-4" />
                        <span>Ouvrir l'Analyse Complète DIESEL ✖</span>
                      </button>
                    </div>
                  ) : null}
                </div>
              )}
            </>
          ) : (
            // Tab 2: User Requests History
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-white">Vos propositions de matchs</h3>
                  <p className="text-xs text-slate-400">Historique des rencontres que vous avez soumises pour analyse</p>
                </div>
                <button
                  onClick={loadHistory}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 font-bold"
                >
                  Actualiser
                </button>
              </div>

              {isLoadingHistory ? (
                <div className="py-12 flex flex-col items-center justify-center gap-2 text-slate-400 text-xs">
                  <div className="w-6 h-6 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
                  <span>Chargement de l'historique...</span>
                </div>
              ) : requestHistory.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-xs space-y-2 bg-slate-900/50 rounded-2xl border border-slate-800">
                  <Sparkles className="w-8 h-8 text-slate-600 mx-auto" />
                  <p className="font-semibold text-slate-300">Aucune rencontre proposée pour le moment.</p>
                  <p className="text-[11px] text-slate-500">Utilisez l'onglet « Rechercher » pour proposer un match d'un grand championnat.</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {requestHistory.map((req) => (
                    <div
                      key={req.id}
                      className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all flex items-center justify-between gap-3"
                    >
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-[#D4AF37]/20 text-[#D4AF37] text-[9px] font-black uppercase">
                            {req.competitionName}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {new Date(req.requestedAt).toLocaleDateString('fr-FR')} {new Date(req.requestedAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <div className="text-xs font-black text-white">
                          {req.homeTeamName} <span className="text-slate-500 font-normal">vs</span> {req.awayTeamName}
                        </div>
                        {req.matchDate && (
                          <div className="text-[10px] text-slate-400">
                            Date du match: {req.matchDate}
                          </div>
                        )}
                      </div>

                      <button
                        onClick={async () => {
                          const m = await footballApiClient.getMatchById(req.matchId);
                          if (m) {
                            onSelectMatch(m);
                            onClose();
                          }
                        }}
                        className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-[#D4AF37] text-slate-300 hover:text-black text-xs font-bold transition-all flex items-center gap-1.5 flex-shrink-0"
                      >
                        <span>Revoir</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#0B1120] border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Moteur DIESEL ✖ V4 • API Football Connectée</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-all"
          >
            Fermer
          </button>
        </div>

      </div>
    </div>
  );
};
