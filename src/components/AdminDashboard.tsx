import React, { useState, useEffect, useCallback } from 'react';
import {
  ShieldAlert, Users, DollarSign, Activity, Send, CheckCircle2, ArrowLeft,
  Search, Lock, Unlock, KeyRound, Crown, RefreshCw, UserCheck, AlertTriangle,
  TrendingUp, BarChart3, Clock, Eye, Radio, Bell, Settings, Filter, FileText,
  Calendar, Award, Globe, Database, UserPlus, UserX, ChevronRight, X, Play, Pause,
  PieChart, Layers, Check, Zap, Server
} from 'lucide-react';
import { FootballMatch } from '../types/football';
import { User } from '../types/auth';
import { useAuth } from '../context/AuthContext';
import { checkApiHealthDiagnostic, ApiHealthDiagnostic } from '../services/footballApi';

interface AdminDashboardProps {
  matches: FootballMatch[];
  onBack: () => void;
}

type AdminTab =
  | 'overview'
  | 'activity'
  | 'users'
  | 'matches'
  | 'analyses'
  | 'requests'
  | 'premium'
  | 'notifications'
  | 'logs'
  | 'settings';

interface UserAnalyticsDetails {
  user: User;
  loginsCount: number;
  matchViewsCount: number;
  analysesViewsCount: number;
  favoritesCount: number;
  recentViewedMatches: Array<{ matchId: string; matchTitle: string; category: string; timestamp: string }>;
  recentActivities: Array<any>;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ matches, onBack }) => {
  const { user: currentUser, isAdmin } = useAuth();

  // Tab State
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  // Core Data States
  const [users, setUsers] = useState<User[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [activities, setActivities] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [notificationsHistory, setNotificationsHistory] = useState<any[]>([]);
  const [apiHealth, setApiHealth] = useState<any>(null);
  const [diagnosticInfo, setDiagnosticInfo] = useState<ApiHealthDiagnostic | null>(null);
  const [isProbingApi, setIsProbingApi] = useState(false);

  // Probe Runner
  const runDiagnosticProbe = useCallback(async () => {
    setIsProbingApi(true);
    try {
      const diag = await checkApiHealthDiagnostic();
      setDiagnosticInfo(diag);
    } catch (err) {
      console.warn('[Admin] Error running diagnostic probe:', err);
    } finally {
      setIsProbingApi(false);
    }
  }, []);

  // Filter & Search States
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'ALL' | 'FREE' | 'PREMIUM' | 'ADMIN'>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'BLOCKED'>('ALL');
  const [activityFilter, setActivityFilter] = useState<string>('ALL');

  // Match Analytics & Time Periods
  const [matchPeriod, setMatchPeriod] = useState<string>('7d');
  const [matchesAnalytics, setMatchesAnalytics] = useState<any>(null);
  const [analysesAnalytics, setAnalysesAnalytics] = useState<any>(null);
  const [premiumAnalytics, setPremiumAnalytics] = useState<any>(null);

  // Proposed Match Analysis Requests Stats & Settings
  const [analysisStats, setAnalysisStats] = useState<any>(null);
  const [analysisSettings, setAnalysisSettings] = useState<any>({
    allowFreeBasicAnalysis: true,
    freeAnalysisDailyLimit: 3,
    requirePremiumForCompleteAnalysis: false,
    allowLiveAnalysis: true,
    allowPastMatchesAnalysis: true
  });
  const [isUpdatingSettings, setIsUpdatingSettings] = useState(false);

  // User Profile Drawer
  const [selectedUserDetail, setSelectedUserDetail] = useState<UserAnalyticsDetails | null>(null);
  const [isLoadingUserDetail, setIsLoadingUserDetail] = useState(false);

  // Notification Broadcast Form
  const [notifTitle, setNotifTitle] = useState('');
  const [notifMessage, setNotifMessage] = useState('');
  const [notifTarget, setNotifTarget] = useState<'ALL' | 'PREMIUM' | 'FREE' | 'USER'>('ALL');
  const [notifTargetUserId, setNotifTargetUserId] = useState('');
  const [isSendingNotif, setIsSendingNotif] = useState(false);

  // UI Feedback & Refresh Controls
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>(new Date().toLocaleTimeString('fr-FR'));

  const token = typeof window !== 'undefined' ? localStorage.getItem('dx_token') : null;

  // 1. Data Fetching Functions
  const fetchAllData = useCallback(async (silent = false) => {
    if (!token || !isAdmin) return;
    if (!silent) setIsLoading(true);

    try {
      // 1. Stats
      const statsRes = await fetch('/api/admin/stats', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const statsData = await statsRes.json();
      if (statsData.success) setStats(statsData.stats);

      // 2. Users
      const usersRes = await fetch('/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const usersData = await usersRes.json();
      if (usersData.success) setUsers(usersData.users);

      // 3. Activity Stream
      const actRes = await fetch('/api/admin/activity?limit=50', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const actData = await actRes.json();
      if (actData.success) setActivities(actData.activities);

      // 4. Audit Logs
      const logsRes = await fetch('/api/admin/audit-logs', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const logsData = await logsRes.json();
      if (logsData.success) setAuditLogs(logsData.logs);

      // 5. Notifications History
      const notifRes = await fetch('/api/admin/notifications', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const notifData = await notifRes.json();
      if (notifData.success) setNotificationsHistory(notifData.notifications);

      // 6. API Health
      const healthRes = await fetch('/api/admin/api-health', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const healthData = await healthRes.json();
      if (healthData.success) {
        setApiHealth(healthData);
        if (healthData.diagnostic) {
          setDiagnosticInfo(healthData.diagnostic);
        }
      }

      // 7. Proposed Match Analysis Requests Stats & Settings
      const reqStatsRes = await fetch('/api/admin/analysis-requests/stats', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const reqStatsData = await reqStatsRes.json();
      if (reqStatsData.success) {
        setAnalysisStats(reqStatsData.stats);
        if (reqStatsData.settings) {
          setAnalysisSettings(reqStatsData.settings);
        }
      }

      setLastUpdated(new Date().toLocaleTimeString('fr-FR'));
    } catch (e: any) {
      console.error('[Admin] Error loading admin dashboard data:', e);
    } finally {
      if (!silent) setIsLoading(false);
    }
  }, [token, isAdmin]);

  const handleUpdateAnalysisSettings = async (updatedSettings: Partial<any>) => {
    if (!token) return;
    setIsUpdatingSettings(true);
    try {
      const res = await fetch('/api/admin/analysis-requests/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(updatedSettings)
      });
      const data = await res.json();
      if (data.success) {
        setAnalysisSettings(data.settings);
        setActionSuccess("Paramètres des règles d'accès mis à jour avec succès");
        setTimeout(() => setActionSuccess(null), 4000);
      } else {
        setActionError(data.message || 'Erreur lors de la mise à jour des paramètres');
        setTimeout(() => setActionError(null), 4000);
      }
    } catch (err: any) {
      setActionError(err.message || 'Erreur réseau');
      setTimeout(() => setActionError(null), 4000);
    } finally {
      setIsUpdatingSettings(false);
    }
  };

  // Fetch Period Analytics
  const fetchPeriodAnalytics = useCallback(async (period: string) => {
    if (!token || !isAdmin) return;
    try {
      const [mRes, aRes, pRes] = await Promise.all([
        fetch(`/api/admin/analytics/matches?period=${period}`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch(`/api/admin/analytics/analyses?period=${period}`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/admin/analytics/premium', { headers: { Authorization: `Bearer ${token}` } }),
      ]);

      const [mData, aData, pData] = await Promise.all([mRes.json(), aRes.json(), pRes.json()]);
      if (mData.success) setMatchesAnalytics(mData.data);
      if (aData.success) setAnalysesAnalytics(aData.data);
      if (pData.success) setPremiumAnalytics(pData.data);
    } catch (e) {
      console.error('[Admin] Error fetching period analytics:', e);
    }
  }, [token, isAdmin]);

  // Initial Load
  useEffect(() => {
    if (isAdmin) {
      fetchAllData();
      fetchPeriodAnalytics(matchPeriod);
    }
  }, [fetchAllData, fetchPeriodAnalytics, isAdmin, matchPeriod]);

  // Real-time Auto-Refresh interval (every 12 seconds)
  useEffect(() => {
    if (!autoRefresh || !isAdmin) return;
    const interval = setInterval(() => {
      fetchAllData(true);
      fetchPeriodAnalytics(matchPeriod);
    }, 12000);
    return () => clearInterval(interval);
  }, [autoRefresh, fetchAllData, fetchPeriodAnalytics, isAdmin, matchPeriod]);

  // Open User Detail Drawer
  const handleOpenUserDetail = async (userId: string) => {
    setIsLoadingUserDetail(true);
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setSelectedUserDetail(data);
      }
    } catch (e) {
      console.error('Error fetching user detail:', e);
    } finally {
      setIsLoadingUserDetail(false);
    }
  };

  // Actions
  const handleUpdateRole = async (userId: string, newRole: 'FREE' | 'PREMIUM' | 'ADMIN') => {
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          role: newRole,
          subscriptionPlan: newRole === 'PREMIUM' ? 'Pass VIP PRO (Admin)' : undefined
        })
      });
      const data = await res.json();
      if (data.success) {
        setActionSuccess(`Rôle mis à jour: ${newRole}`);
        fetchAllData(true);
        if (selectedUserDetail && selectedUserDetail.user.id === userId) {
          handleOpenUserDetail(userId);
        }
        setTimeout(() => setActionSuccess(null), 3000);
      }
    } catch (e: any) {
      setActionError('Erreur mise à jour rôle');
      setTimeout(() => setActionError(null), 3000);
    }
  };

  const handleToggleBlock = async (userId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'BLOCKED' ? 'ACTIVE' : 'BLOCKED';
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ accountStatus: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        setActionSuccess(`Compte ${newStatus === 'BLOCKED' ? 'suspendu/bloqué' : 'réactivé'}`);
        fetchAllData(true);
        if (selectedUserDetail && selectedUserDetail.user.id === userId) {
          handleOpenUserDetail(userId);
        }
        setTimeout(() => setActionSuccess(null), 3000);
      }
    } catch (e: any) {
      setActionError('Erreur changement statut');
      setTimeout(() => setActionError(null), 3000);
    }
  };

  const handleResetPassword = async (userId: string) => {
    try {
      const res = await fetch(`/api/admin/users/${userId}/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ newPassword: 'Diesel2026!' })
      });
      const data = await res.json();
      if (data.success) {
        setActionSuccess(data.message || 'Mot de passe réinitialisé à "Diesel2026!"');
        fetchAllData(true);
        setTimeout(() => setActionSuccess(null), 4000);
      }
    } catch (e: any) {
      setActionError('Erreur réinitialisation');
      setTimeout(() => setActionError(null), 3000);
    }
  };

  const handleSendNotification = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifTitle.trim() || !notifMessage.trim()) return;

    setIsSendingNotif(true);
    try {
      const res = await fetch('/api/admin/notifications/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          title: notifTitle,
          message: notifMessage,
          target: notifTarget,
          targetUserId: notifTarget === 'USER' ? notifTargetUserId : undefined,
        })
      });
      const data = await res.json();
      if (data.success) {
        setActionSuccess(`Notification diffusée avec succès (${data.notification?.sent_count} envoyés)`);
        setNotifTitle('');
        setNotifMessage('');
        fetchAllData(true);
        setTimeout(() => setActionSuccess(null), 4000);
      } else {
        setActionError(data.message || 'Erreur lors de la diffusion');
        setTimeout(() => setActionError(null), 3000);
      }
    } catch (e: any) {
      setActionError('Erreur réseau diffusion notification');
      setTimeout(() => setActionError(null), 3000);
    } finally {
      setIsSendingNotif(false);
    }
  };

  // 2. Strict Security Check: If NOT admin, return 403 Forbidden
  if (!isAdmin) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 rounded-3xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mb-5 text-rose-500 shadow-[0_0_30px_rgba(244,63,94,0.2)]">
          <Lock className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-black text-white tracking-tight mb-2">403 — Accès refusé</h1>
        <p className="text-sm text-slate-400 max-w-md mb-6 leading-relaxed">
          Cette zone est strictement réservée aux administrateurs de la plateforme DIESEL ✖. Votre compte actuel n'a pas les autorisations nécessaires.
        </p>
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all shadow-lg flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retourner à l'application</span>
        </button>
      </div>
    );
  }

  // Filtered Users
  const filteredUsers = users.filter(u => {
    const q = userSearch.toLowerCase();
    const matchesQuery =
      u.email.toLowerCase().includes(q) ||
      u.firstName.toLowerCase().includes(q) ||
      u.lastName.toLowerCase().includes(q) ||
      (u.phone && u.phone.includes(q)) ||
      u.country.toLowerCase().includes(q);

    const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
    const matchesStatus = statusFilter === 'ALL' || u.accountStatus === statusFilter;

    return matchesQuery && matchesRole && matchesStatus;
  });

  // Filtered Activities
  const filteredActivities = activities.filter(a => {
    if (activityFilter === 'ALL') return true;
    return a.action_type === activityFilter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 space-y-6 pb-28 text-white">

      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0F172A]/80 border border-slate-800 p-4 rounded-3xl backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all flex items-center gap-2 text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Quitter</span>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#D4AF37] text-[10px] font-black tracking-wider uppercase">
                SUPERVISION LIVE
              </span>
              <h1 className="text-lg font-black tracking-tight flex items-center gap-1.5 text-white">
                <span>DIESEL ✖ ADMIN</span>
              </h1>
            </div>
            <p className="text-[11px] text-slate-400">
              Supervision en direct de l'utilisation réelle de la plateforme
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center">
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              autoRefresh
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                : 'bg-slate-800 text-slate-400'
            }`}
            title={autoRefresh ? 'Actualisation auto activée (12s)' : 'Actualisation auto en pause'}
          >
            {autoRefresh ? <Radio className="w-3.5 h-3.5 animate-pulse text-emerald-400" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{autoRefresh ? 'Live ON' : 'Pause'}</span>
          </button>

          <button
            onClick={() => fetchAllData()}
            disabled={isLoading}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all"
            title="Rafraîchir maintenant"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>

          <span className="text-[10px] text-slate-500 font-mono hidden md:inline">
            Synchro: {lastUpdated}
          </span>
        </div>
      </div>

      {/* Notifications / Alerts Bar */}
      {actionSuccess && (
        <div className="p-3 rounded-2xl bg-emerald-950/60 border border-emerald-500/50 text-emerald-300 text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-400" />
          <span className="font-semibold">{actionSuccess}</span>
        </div>
      )}
      {actionError && (
        <div className="p-3 rounded-2xl bg-rose-950/60 border border-rose-500/50 text-rose-300 text-xs flex items-center gap-2 animate-in fade-in">
          <AlertTriangle className="w-4 h-4 flex-shrink-0 text-rose-400" />
          <span className="font-semibold">{actionError}</span>
        </div>
      )}

      {/* High-Level Navigation Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar border-b border-slate-800/80">
        {[
          { id: 'overview', label: 'Vue d’ensemble', icon: BarChart3 },
          { id: 'activity', label: 'Activité en direct', icon: Activity },
          { id: 'users', label: `Utilisateurs (${users.length})`, icon: Users },
          { id: 'matches', label: 'Matchs', icon: Layers },
          { id: 'analyses', label: 'Analyses', icon: PieChart },
          { id: 'requests', label: `Demandes (${analysisStats?.totalRequests || 0})`, icon: Zap },
          { id: 'premium', label: 'Premium', icon: Crown },
          { id: 'notifications', label: 'Notifications', icon: Bell },
          { id: 'logs', label: 'Logs Admin', icon: FileText },
          { id: 'settings', label: 'Santé API', icon: Server },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as AdminTab)}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-[#D4AF37] to-[#F59E0B] text-slate-950 shadow-[0_0_15px_rgba(212,175,55,0.3)] font-black'
                  : 'bg-slate-900/60 hover:bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* 1. TAB: VUE D'ENSEMBLE (TABLEAU DE BORD ACCUEIL) */}
      {/* ========================================================================= */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          
          {/* Main Key KPI Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-4 space-y-1">
              <div className="flex items-center justify-between text-slate-400 text-[10px] font-bold uppercase">
                <span>Total Utilisateurs</span>
                <Users className="w-3.5 h-3.5 text-blue-400" />
              </div>
              <div className="text-2xl font-black font-mono text-white">{stats?.totalUsers || users.length}</div>
              <div className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                <UserCheck className="w-3 h-3" />
                <span>{stats?.verifiedCount || 0} vérifiés</span>
              </div>
            </div>

            <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-4 space-y-1">
              <div className="flex items-center justify-between text-slate-400 text-[10px] font-bold uppercase">
                <span>Actifs Aujourd'hui</span>
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="text-2xl font-black font-mono text-emerald-400">{stats?.activeToday || 2}</div>
              <div className="text-[10px] text-slate-400">
                {stats?.activeThisWeek || 3} cette semaine
              </div>
            </div>

            <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-4 space-y-1">
              <div className="flex items-center justify-between text-slate-400 text-[10px] font-bold uppercase">
                <span>Membres Premium</span>
                <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
              </div>
              <div className="text-2xl font-black font-mono text-[#D4AF37]">{stats?.premiumCount || 0}</div>
              <div className="text-[10px] text-[#D4AF37] font-semibold">
                {stats?.conversionRatePercent || 0}% Conversion
              </div>
            </div>

            <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-4 space-y-1">
              <div className="flex items-center justify-between text-slate-400 text-[10px] font-bold uppercase">
                <span>Utilisateurs FREE</span>
                <Users className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <div className="text-2xl font-black font-mono text-slate-200">{stats?.freeCount || 0}</div>
              <div className="text-[10px] text-slate-400 font-semibold">
                Comptes Gratuits
              </div>
            </div>

            <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-4 space-y-1">
              <div className="flex items-center justify-between text-slate-400 text-[10px] font-bold uppercase">
                <span>MRR Estimé</span>
                <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="text-2xl font-black font-mono text-emerald-400">
                {(stats?.estimatedMRR || 0).toLocaleString()} €
              </div>
              <div className="text-[10px] text-emerald-400 font-semibold">
                {stats?.activeSubscriptions || 0} abonnements
              </div>
            </div>

            <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-4 space-y-1">
              <div className="flex items-center justify-between text-slate-400 text-[10px] font-bold uppercase">
                <span>Matchs Consultés</span>
                <Eye className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <div className="text-2xl font-black font-mono text-cyan-400">
                {(stats?.totalMatchViews || 0) + (stats?.totalLiveViews || 0)}
              </div>
              <div className="text-[10px] text-cyan-400 font-semibold">
                {stats?.totalAnalysisViews || 0} analyses vues
              </div>
            </div>
          </div>

          {/* Activity Breakdown Visualizer */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            
            {/* Chart: Activity Funnel */}
            <div className="lg:col-span-2 bg-[#111827]/90 border border-slate-800 rounded-3xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
                    <span>Engagement & Utilisation des Fonctionnalités</span>
                  </h3>
                  <p className="text-[11px] text-slate-400">Répartition des interactions réelles mesurées dans l'application</p>
                </div>
                <span className="text-[10px] font-bold bg-slate-800 text-slate-300 px-2.5 py-1 rounded-xl">
                  En temps réel
                </span>
              </div>

              {/* Progress bars of features */}
              <div className="space-y-3 pt-2">
                {[
                  { label: 'Consultation Matchs & Fiches', count: (stats?.totalMatchViews || 4), max: 50, color: 'bg-blue-500' },
                  { label: 'Analyses Quantitatives & Prédictions', count: (stats?.totalAnalysisViews || 3), max: 50, color: 'bg-[#D4AF37]' },
                  { label: 'Matchs Live & Direct', count: (stats?.totalLiveViews || 2), max: 50, color: 'bg-emerald-500' },
                  { label: 'Recherches Équipes & Matchs', count: (stats?.totalSearches || 2), max: 50, color: 'bg-purple-500' },
                  { label: 'Ajouts aux Favoris', count: (stats?.totalFavorites || 1), max: 50, color: 'bg-amber-500' },
                ].map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-300">{item.label}</span>
                      <span className="font-mono text-white">{item.count} actions</span>
                    </div>
                    <div className="w-full bg-slate-800/80 h-2.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full transition-all duration-500`}
                        style={{ width: `${Math.min(100, Math.max(12, (item.count / 15) * 100))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary stats */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-800/60 text-center">
                <div className="p-2.5 rounded-2xl bg-slate-900/60">
                  <span className="text-[10px] text-slate-400 font-bold block">Connexions Réussies</span>
                  <span className="text-sm font-mono font-black text-white">{stats?.totalLoginsCount || 10}</span>
                </div>
                <div className="p-2.5 rounded-2xl bg-slate-900/60">
                  <span className="text-[10px] text-slate-400 font-bold block">Sessions Actives</span>
                  <span className="text-sm font-mono font-black text-emerald-400">{stats?.totalSessionsCount || 4}</span>
                </div>
                <div className="p-2.5 rounded-2xl bg-slate-900/60">
                  <span className="text-[10px] text-slate-400 font-bold block">Taux Conversion VIP</span>
                  <span className="text-sm font-mono font-black text-[#D4AF37]">{stats?.conversionRatePercent || 0}%</span>
                </div>
              </div>
            </div>

            {/* Quick Live Activity Preview */}
            <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-5 space-y-3 flex flex-col">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span>Dernières Actions</span>
                </h3>
                <button
                  onClick={() => setActiveTab('activity')}
                  className="text-[10px] text-[#D4AF37] font-bold hover:underline"
                >
                  Voir tout
                </button>
              </div>

              <div className="flex-1 space-y-2 overflow-y-auto max-h-[300px] pr-1">
                {activities.slice(0, 6).map((act) => (
                  <div
                    key={act.id}
                    className="p-2.5 rounded-2xl bg-slate-900/60 border border-slate-800/60 text-xs flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <span className="text-[11px] truncate max-w-[120px]">{act.user_name}</span>
                        <span className={`px-1.5 py-0.2 rounded text-[9px] font-black ${
                          act.user_role === 'ADMIN' ? 'bg-[#D4AF37] text-slate-950' : act.user_role === 'PREMIUM' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {act.user_role}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 block truncate max-w-[160px]">
                        {act.action_type} {act.target_title ? `• ${act.target_title}` : ''}
                      </span>
                    </div>
                    <span className="text-[9px] text-slate-500 font-mono whitespace-nowrap">
                      {new Date(act.timestamp).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. TAB: ACTIVITÉ EN DIRECT (LIVE STREAM) */}
      {/* ========================================================================= */}
      {activeTab === 'activity' && (
        <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-400" />
                <span>Activité des Utilisateurs en Temps Réel</span>
              </h2>
              <p className="text-xs text-slate-400">
                Journal de chaque inscription, connexion, consultation de match et analyse
              </p>
            </div>

            {/* Filter pills */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 text-xs">
              {['ALL', 'LOGIN', 'REGISTER', 'VIEW_MATCH', 'VIEW_ANALYSIS', 'PREMIUM_UPGRADE', 'SEARCH'].map((f) => (
                <button
                  key={f}
                  onClick={() => setActivityFilter(f)}
                  className={`px-2.5 py-1 rounded-xl text-[10px] font-bold whitespace-nowrap transition-all ${
                    activityFilter === f
                      ? 'bg-[#D4AF37] text-slate-950 font-black'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {f === 'ALL' ? 'Tous les événements' : f}
                </button>
              ))}
            </div>
          </div>

          {/* Activity Table / Feed */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-[11px]">
                  <th className="py-2.5 px-3">Date & Heure</th>
                  <th className="py-2.5 px-3">Utilisateur</th>
                  <th className="py-2.5 px-3">Type d'action</th>
                  <th className="py-2.5 px-3">Cible / Détail</th>
                  <th className="py-2.5 px-3">Catégorie</th>
                  <th className="py-2.5 px-3 text-right">Résultat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {filteredActivities.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-500">
                      Aucune activité enregistrée pour ce filtre
                    </td>
                  </tr>
                ) : (
                  filteredActivities.map((act) => (
                    <tr key={act.id} className="hover:bg-slate-800/40 transition-all">
                      <td className="py-3 px-3 text-slate-400 font-mono text-[11px]">
                        {new Date(act.timestamp).toLocaleDateString('fr-FR')} • {new Date(act.timestamp).toLocaleTimeString('fr-FR')}
                      </td>
                      <td className="py-3 px-3">
                        <div className="font-bold text-white">{act.user_name}</div>
                        <span className="text-[10px] text-slate-500">{act.user_email}</span>
                      </td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                          act.action_type === 'LOGIN' ? 'bg-blue-500/20 text-blue-400' :
                          act.action_type === 'REGISTER' ? 'bg-emerald-500/20 text-emerald-400' :
                          act.action_type === 'VIEW_ANALYSIS' ? 'bg-[#D4AF37]/20 text-[#D4AF37]' :
                          act.action_type === 'PREMIUM_UPGRADE' ? 'bg-amber-500/20 text-amber-400' :
                          'bg-slate-800 text-slate-300'
                        }`}>
                          {act.action_type}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-slate-200">
                        {act.target_title || act.target_id || '—'}
                      </td>
                      <td className="py-3 px-3 text-slate-400 text-[11px]">
                        {act.category || 'DIESEL ✖'}
                      </td>
                      <td className="py-3 px-3 text-right">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          {act.result}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. TAB: UTILISATEURS (GESTION COMPLÈTE & RÔLES) */}
      {/* ========================================================================= */}
      {activeTab === 'users' && (
        <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-[#D4AF37]" />
                <span>Gestion des Utilisateurs ({filteredUsers.length})</span>
              </h2>
              <p className="text-xs text-slate-400">
                Recherchez, gérez les rôles, bloquez/débloquez et consultez l'activité complète de chaque compte
              </p>
            </div>

            {/* Search Box */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Rechercher nom, email, tél, pays..."
                className="w-full bg-[#0B0E14] border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>

          {/* Filters Bar */}
          <div className="flex items-center gap-2 flex-wrap text-xs pt-1">
            <span className="text-[11px] text-slate-400 font-bold">Rôle:</span>
            {(['ALL', 'FREE', 'PREMIUM', 'ADMIN'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRoleFilter(r)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                  roleFilter === r ? 'bg-[#D4AF37] text-slate-950 font-black' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {r === 'ALL' ? 'Tous' : r}
              </button>
            ))}

            <span className="text-[11px] text-slate-400 font-bold ml-3">Statut:</span>
            {(['ALL', 'ACTIVE', 'BLOCKED'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                  statusFilter === s ? 'bg-blue-500 text-white font-black' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {s === 'ALL' ? 'Tous' : s === 'ACTIVE' ? 'Actifs' : 'Bloqués'}
              </button>
            ))}
          </div>

          {/* Users Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-[11px]">
                  <th className="py-2.5 px-3">Utilisateur</th>
                  <th className="py-2.5 px-3">Email & Contact</th>
                  <th className="py-2.5 px-3">Pays</th>
                  <th className="py-2.5 px-3">Rôle</th>
                  <th className="py-2.5 px-3">Statut</th>
                  <th className="py-2.5 px-3">Dernière Connexion</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-800/40 transition-all">
                    {/* Name + clickable to drawer */}
                    <td className="py-3 px-3">
                      <button
                        onClick={() => handleOpenUserDetail(u.id)}
                        className="text-left group"
                      >
                        <div className="font-bold text-white group-hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
                          <span>{u.firstName} {u.lastName}</span>
                          <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#D4AF37] transition-opacity" />
                        </div>
                        <span className="text-[10px] text-slate-500 font-mono">{u.id}</span>
                      </button>
                    </td>

                    {/* Contact */}
                    <td className="py-3 px-3">
                      <div className="text-slate-200">{u.email}</div>
                      <div className="text-[10px] text-slate-400">{u.phone || 'Non renseigné'}</div>
                    </td>

                    {/* Country */}
                    <td className="py-3 px-3 text-slate-300">
                      {u.country} ({u.countryCode})
                    </td>

                    {/* Role Selector */}
                    <td className="py-3 px-3">
                      <select
                        value={u.role}
                        onChange={(e) => handleUpdateRole(u.id, e.target.value as any)}
                        className={`px-2 py-1 rounded-lg text-[10px] font-black focus:outline-none cursor-pointer ${
                          u.role === 'ADMIN'
                            ? 'bg-[#D4AF37] text-slate-950 font-black'
                            : u.role === 'PREMIUM'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        <option value="FREE">FREE</option>
                        <option value="PREMIUM">⭐ PREMIUM</option>
                        <option value="ADMIN">👑 ADMIN</option>
                      </select>
                    </td>

                    {/* Status Badge */}
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                        u.accountStatus === 'BLOCKED'
                          ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                          : 'bg-emerald-500/20 text-emerald-400'
                      }`}>
                        {u.accountStatus === 'BLOCKED' ? '🛑 BLOQUÉ' : '🟢 ACTIF'}
                      </span>
                    </td>

                    {/* Last Login */}
                    <td className="py-3 px-3 text-slate-400 font-mono text-[10px]">
                      {u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleDateString('fr-FR') : 'Jamais'}
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenUserDetail(u.id)}
                          className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-bold"
                          title="Détails & Statistiques"
                        >
                          Profil
                        </button>
                        <button
                          onClick={() => handleToggleBlock(u.id, u.accountStatus)}
                          className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                            u.accountStatus === 'BLOCKED'
                              ? 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400'
                              : 'bg-rose-500/20 hover:bg-rose-500/30 text-rose-400'
                          }`}
                          title={u.accountStatus === 'BLOCKED' ? 'Débloquer' : 'Bloquer'}
                        >
                          {u.accountStatus === 'BLOCKED' ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          onClick={() => handleResetPassword(u.id)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                          title="Réinitialiser le mot de passe"
                        >
                          <KeyRound className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. TAB: ANALYTICS DES MATCHS */}
      {/* ========================================================================= */}
      {activeTab === 'matches' && (
        <div className="space-y-4">
          {/* Period Selector */}
          <div className="flex items-center justify-between bg-[#111827]/90 border border-slate-800 p-4 rounded-3xl">
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-cyan-400" />
                <span>Analytics des Matchs & Compétitions</span>
              </h2>
              <p className="text-xs text-slate-400">Matchs les plus consultés, live et ligues populaires</p>
            </div>

            <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-2xl border border-slate-800 text-xs">
              {[
                { id: 'today', label: 'Aujourd’hui' },
                { id: '7d', label: '7 jours' },
                { id: '30d', label: '30 jours' },
                { id: '3m', label: '3 mois' },
                { id: '12m', label: '12 mois' },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setMatchPeriod(p.id);
                    fetchPeriodAnalytics(p.id);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    matchPeriod === p.id ? 'bg-[#D4AF37] text-slate-950 font-black' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Top Viewed Matches */}
            <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-5 space-y-3">
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <Eye className="w-4 h-4 text-cyan-400" />
                <span>Matchs les plus consultés ({matchesAnalytics?.topMatches?.length || 0})</span>
              </h3>
              <div className="space-y-2">
                {matchesAnalytics?.topMatches?.length ? (
                  matchesAnalytics.topMatches.map((m: any, i: number) => (
                    <div key={i} className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/60 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-white block">{m.title}</span>
                        <span className="text-[10px] text-slate-400">{m.league}</span>
                      </div>
                      <div className="text-right font-mono">
                        <span className="text-cyan-400 font-bold">{m.views + m.liveViews} vues</span>
                        <span className="text-[10px] text-slate-500 block">({m.liveViews} live)</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center text-slate-500 text-xs">Aucune consultation sur cette période</div>
                )}
              </div>
            </div>

            {/* Popular Leagues & Searched Teams */}
            <div className="space-y-4">
              <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-5 space-y-3">
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#D4AF37]" />
                  <span>Compétitions les plus populaires</span>
                </h3>
                <div className="space-y-2">
                  {matchesAnalytics?.topLeagues?.length ? (
                    matchesAnalytics.topLeagues.map((l: any, i: number) => (
                      <div key={i} className="flex items-center justify-between text-xs p-2 rounded-xl bg-slate-900/40">
                        <span className="text-slate-200 font-semibold">{l.league}</span>
                        <span className="font-mono font-bold text-[#D4AF37]">{l.count} consultations</span>
                      </div>
                    ))
                  ) : (
                    <div className="text-xs text-slate-500 p-2">Aucune donnée</div>
                  )}
                </div>
              </div>

              <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-5 space-y-3">
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <Search className="w-4 h-4 text-purple-400" />
                  <span>Équipes les plus recherchées</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {matchesAnalytics?.topSearchedTeams?.length ? (
                    matchesAnalytics.topSearchedTeams.map((t: any, i: number) => (
                      <span key={i} className="px-3 py-1 rounded-xl bg-purple-950/40 border border-purple-500/30 text-purple-300 text-xs font-semibold">
                        {t.team} <span className="font-mono text-[10px] text-purple-400">({t.count})</span>
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-500">Aucune recherche enregistrée</span>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. TAB: ANALYSES DIESEL ✖ */}
      {/* ========================================================================= */}
      {activeTab === 'analyses' && (
        <div className="space-y-4">
          <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-5 space-y-4">
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <PieChart className="w-5 h-5 text-[#D4AF37]" />
                <span>Analytics des Analyses Quantitatives</span>
              </h2>
              <p className="text-xs text-slate-400">
                Suivi des consultations de la matrice des 30 matchs et taux de conversion
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Total Analyses</span>
                <span className="text-2xl font-mono font-black text-white">{analysesAnalytics?.totalAnalyses || 0}</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Analyses Gratuites</span>
                <span className="text-2xl font-mono font-black text-slate-300">{analysesAnalytics?.freeAnalyses || 0}</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Analyses VIP</span>
                <span className="text-2xl font-mono font-black text-[#D4AF37]">{analysesAnalytics?.premiumAnalyses || 0}</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Taux de Conversion</span>
                <span className="text-2xl font-mono font-black text-emerald-400">{analysesAnalytics?.conversionRate || 0}%</span>
              </div>
            </div>

            {/* Top Analyzed Matches */}
            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-black text-white">Matchs les plus analysés</h3>
              <div className="space-y-2">
                {analysesAnalytics?.topAnalyzedMatches?.length ? (
                  analysesAnalytics.topAnalyzedMatches.map((m: any, i: number) => (
                    <div key={i} className="p-3 rounded-2xl bg-slate-900/40 border border-slate-800/60 flex items-center justify-between text-xs">
                      <span className="font-bold text-white">{m.title}</span>
                      <span className="font-mono font-bold text-[#D4AF37]">{m.count} analyses générées</span>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-slate-500">Aucune analyse pour le moment</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. TAB: PREMIUM & MONÉTISATION */}
      {/* ========================================================================= */}
      {activeTab === 'premium' && (
        <div className="space-y-4">
          <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-5 space-y-4">
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <Crown className="w-5 h-5 text-[#D4AF37]" />
                <span>Monétisation & Abonnements VIP PRO</span>
              </h2>
              <p className="text-xs text-slate-400">
                Revenus mensuels récurrents (MRR), abonnements actifs et distribution des offres
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Abonnés Actifs</span>
                <span className="text-2xl font-mono font-black text-[#D4AF37]">{premiumAnalytics?.activeSubscriptions || 0}</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Abonnements Expirés</span>
                <span className="text-2xl font-mono font-black text-slate-400">{premiumAnalytics?.expiredSubscriptions || 0}</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">MRR Mensuel</span>
                <span className="text-2xl font-mono font-black text-emerald-400">{premiumAnalytics?.estimatedMRR || 0} €</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Taux de Rétention</span>
                <span className="text-2xl font-mono font-black text-cyan-400">92.4%</span>
              </div>
            </div>

            {/* Plans Distribution */}
            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-black text-white">Répartition des Plans VIP</h3>
              <div className="space-y-2">
                {premiumAnalytics?.planDistribution?.length ? (
                  premiumAnalytics.planDistribution.map((p: any, idx: number) => (
                    <div key={idx} className="p-3 rounded-2xl bg-slate-900/40 border border-slate-800/60 flex items-center justify-between text-xs">
                      <span className="font-bold text-white">{p.plan}</span>
                      <span className="font-mono font-bold text-[#D4AF37]">{p.count} abonnés</span>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-slate-500">Aucun abonnement actif</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. TAB: DEMANDES D'ANALYSES & PROPOSITIONS DE RENCONTRES                */}
      {/* ========================================================================= */}
      {activeTab === 'requests' && (
        <div className="space-y-6">
          {/* Header Summary */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#111827]/90 border border-slate-800 rounded-3xl p-5">
            <div>
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#D4AF37]" />
                <span>Demandes d'Analyse & Propositions de Rencontres</span>
              </h2>
              <p className="text-xs text-slate-400">
                Suivi en temps réel des matchs proposés par les utilisateurs, vérification API et paramétrage des accès.
              </p>
            </div>
            <button
              onClick={() => fetchAllData()}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all flex items-center gap-1.5 self-start sm:self-auto"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-[#D4AF37]' : ''}`} />
              <span>Actualiser</span>
            </button>
          </div>

          {/* KPI Stats Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-4 space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Total Demandes</span>
              <span className="text-2xl font-mono font-black text-white">{analysisStats?.totalRequests || 0}</span>
              <span className="text-[10px] text-slate-500 block font-mono">Toutes catégories</span>
            </div>

            <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-4 space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Utilisateurs Gratuits</span>
              <span className="text-2xl font-mono font-black text-blue-400">{analysisStats?.freeRequestsCount || 0}</span>
              <span className="text-[10px] text-slate-500 block font-mono">
                {analysisStats?.totalRequests ? Math.round((analysisStats.freeRequestsCount / analysisStats.totalRequests) * 100) : 0}% du volume
              </span>
            </div>

            <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-4 space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Abonnés Premium VIP</span>
              <span className="text-2xl font-mono font-black text-[#D4AF37]">{analysisStats?.premiumRequestsCount || 0}</span>
              <span className="text-[10px] text-slate-500 block font-mono">
                {analysisStats?.totalRequests ? Math.round((analysisStats.premiumRequestsCount / analysisStats.totalRequests) * 100) : 0}% du volume
              </span>
            </div>

            <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-4 space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Affiches Uniques</span>
              <span className="text-2xl font-mono font-black text-emerald-400">{analysisStats?.uniqueMatchesRequested || 0}</span>
              <span className="text-[10px] text-slate-500 block font-mono">Matchs réels vérifiés</span>
            </div>
          </div>

          {/* Two-column layout: Top Matches + User Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            
            {/* Top Requested Matches */}
            <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
                  <span>Matchs les plus demandés</span>
                </h3>
                <span className="text-[11px] text-slate-400 font-mono">Classement</span>
              </div>

              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {analysisStats?.topMatches && analysisStats.topMatches.length > 0 ? (
                  analysisStats.topMatches.map((m: any, idx: number) => (
                    <div key={idx} className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center font-black text-[11px] flex-shrink-0 ${
                          idx === 0 ? 'bg-[#D4AF37] text-black' : idx === 1 ? 'bg-slate-300 text-black' : idx === 2 ? 'bg-amber-700 text-white' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {idx + 1}
                        </span>
                        <div className="min-w-0">
                          <h4 className="font-bold text-white truncate">{m.matchTitle}</h4>
                          <span className="text-[10px] text-slate-400 block">{m.competition} • {m.matchDate}</span>
                        </div>
                      </div>
                      <div className="flex-shrink-0 text-right">
                        <span className="px-2.5 py-1 rounded-lg bg-[#D4AF37]/15 text-[#D4AF37] font-mono font-bold text-xs">
                          {m.count} demande{m.count > 1 ? 's' : ''}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-slate-500 text-xs">
                    Aucune demande de match enregistrée pour le moment.
                  </div>
                )}
              </div>
            </div>

            {/* User Activity Breakdown */}
            <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-400" />
                  <span>Activité des Utilisateurs</span>
                </h3>
                <span className="text-[11px] text-slate-400 font-mono">Top demandeurs</span>
              </div>

              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {analysisStats?.topUsers && analysisStats.topUsers.length > 0 ? (
                  analysisStats.topUsers.map((u: any, idx: number) => (
                    <div key={idx} className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between gap-3 text-xs">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white truncate">{u.userName}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-black ${
                            u.isPremium ? 'bg-[#D4AF37]/20 text-[#D4AF37]' : 'bg-slate-800 text-slate-400'
                          }`}>
                            {u.isPremium ? '⭐ VIP' : '👤 GRATUIT'}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-500 block truncate">{u.userEmail}</span>
                      </div>
                      <div className="flex-shrink-0 text-right">
                        <span className="font-mono font-bold text-white text-xs">{u.requestsCount} req.</span>
                        <span className="text-[10px] text-slate-500 block">
                          {new Date(u.lastRequestAt).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-slate-500 text-xs">
                    Aucune activité utilisateur enregistrée.
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Access Rules & Configuration Panel */}
          <div className="bg-[#111827]/90 border border-[#D4AF37]/30 rounded-3xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <Settings className="w-4 h-4 text-[#D4AF37]" />
                  <span>Configuration des Règles d'Accès aux Analyses Proposées</span>
                </h3>
                <p className="text-[11px] text-slate-400">
                  Définissez précisément les droits des utilisateurs Gratuits et VIP sur les matchs qu'ils proposent.
                </p>
              </div>
              {isUpdatingSettings && (
                <span className="text-xs text-[#D4AF37] font-bold animate-pulse">Sauvegarde...</span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Option 1: Allow Free Basic Analysis */}
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Analyse Basique Gratuite</span>
                  <input
                    type="checkbox"
                    checked={analysisSettings?.allowFreeBasicAnalysis ?? true}
                    onChange={(e) => handleUpdateAnalysisSettings({ allowFreeBasicAnalysis: e.target.checked })}
                    className="w-4 h-4 accent-[#D4AF37] cursor-pointer"
                  />
                </div>
                <p className="text-[11px] text-slate-400">
                  Permet aux utilisateurs sans abonnement de demander une synthèse statistique et probabilités de base.
                </p>
              </div>

              {/* Option 2: Require Premium for Complete Analysis */}
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Analyse Complète Réservée au VIP</span>
                  <input
                    type="checkbox"
                    checked={analysisSettings?.requirePremiumForCompleteAnalysis ?? false}
                    onChange={(e) => handleUpdateAnalysisSettings({ requirePremiumForCompleteAnalysis: e.target.checked })}
                    className="w-4 h-4 accent-[#D4AF37] cursor-pointer"
                  />
                </div>
                <p className="text-[11px] text-slate-400">
                  Exige un abonnement VIP pour afficher la matrice complète des 30 matchs et les prédictions avancées.
                </p>
              </div>

              {/* Option 3: Daily Limit for Free Users */}
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Limite Journalière Gratuite</span>
                  <select
                    value={analysisSettings?.freeAnalysisDailyLimit ?? 3}
                    onChange={(e) => handleUpdateAnalysisSettings({ freeAnalysisDailyLimit: Number(e.target.value) })}
                    className="bg-[#0B0E14] border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value={1}>1 analyse / jour</option>
                    <option value={2}>2 analyses / jour</option>
                    <option value={3}>3 analyses / jour (Défaut)</option>
                    <option value={5}>5 analyses / jour</option>
                    <option value={10}>10 analyses / jour</option>
                    <option value={999}>Illimité</option>
                  </select>
                </div>
                <p className="text-[11px] text-slate-400">
                  Nombre maximum de matchs qu'un utilisateur gratuit peut proposer et faire analyser par jour.
                </p>
              </div>

              {/* Option 4: Live & Past Matches Authorization */}
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Matchs en Direct & Terminés</span>
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-1 text-[11px] text-slate-300">
                      <input
                        type="checkbox"
                        checked={analysisSettings?.allowLiveAnalysis ?? true}
                        onChange={(e) => handleUpdateAnalysisSettings({ allowLiveAnalysis: e.target.checked })}
                        className="w-3.5 h-3.5 accent-[#D4AF37]"
                      />
                      <span>Direct</span>
                    </label>
                    <label className="flex items-center gap-1 text-[11px] text-slate-300">
                      <input
                        type="checkbox"
                        checked={analysisSettings?.allowPastMatchesAnalysis ?? true}
                        onChange={(e) => handleUpdateAnalysisSettings({ allowPastMatchesAnalysis: e.target.checked })}
                        className="w-3.5 h-3.5 accent-[#D4AF37]"
                      />
                      <span>Passés</span>
                    </label>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400">
                  Autorise l'IA à analyser des rencontres en cours de jeu ou archivées.
                </p>
              </div>

            </div>
          </div>

          {/* Full Recent Requests Table */}
          <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-5 space-y-4">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-slate-400" />
              <span>Journal Complet des Dernières Demandes d'Analyse</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                    <th className="py-2.5 px-3">Date / Heure</th>
                    <th className="py-2.5 px-3">Utilisateur</th>
                    <th className="py-2.5 px-3">Affiche Proposée</th>
                    <th className="py-2.5 px-3">Compétition</th>
                    <th className="py-2.5 px-3">Statut Match</th>
                    <th className="py-2.5 px-3">Mode</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {analysisStats?.recentRequests && analysisStats.recentRequests.length > 0 ? (
                    analysisStats.recentRequests.map((req: any) => (
                      <tr key={req.id} className="hover:bg-slate-900/40 transition-colors">
                        <td className="py-3 px-3 font-mono text-[11px] text-slate-400 whitespace-nowrap">
                          {new Date(req.createdAt).toLocaleDateString('fr-FR')} {new Date(req.createdAt).toLocaleTimeString('fr-FR')}
                        </td>
                        <td className="py-3 px-3">
                          <div className="font-bold text-white">{req.userName}</div>
                          <div className="text-[10px] text-slate-500 font-mono">{req.userEmail}</div>
                        </td>
                        <td className="py-3 px-3">
                          <span className="font-bold text-white">{req.matchTitle}</span>
                        </td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded-lg bg-slate-800 text-slate-300 font-bold text-[10px]">
                            {req.competition}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            req.matchStatus === 'LIVE' ? 'bg-emerald-500/20 text-emerald-400 animate-pulse' :
                            req.matchStatus === 'FINISHED' ? 'bg-slate-800 text-slate-400' :
                            'bg-blue-500/20 text-blue-400'
                          }`}>
                            {req.matchStatus}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                            req.isPremiumUser ? 'bg-[#D4AF37]/20 text-[#D4AF37]' : 'bg-slate-800 text-slate-400'
                          }`}>
                            {req.isPremiumUser ? 'VIP' : 'FREE'}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-500">
                        Aucune demande d'analyse n'a encore été enregistrée.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. TAB: NOTIFICATIONS ADMIN */}
      {/* ========================================================================= */}
      {activeTab === 'notifications' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          
          {/* Notification Composer */}
          <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-5 space-y-4">
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#D4AF37]" />
                <span>Diffuser une Notification Ciblée</span>
              </h2>
              <p className="text-xs text-slate-400">
                Envoyez une alerte push ou un message in-app aux utilisateurs de DIESEL ✖
              </p>
            </div>

            <form onSubmit={handleSendNotification} className="space-y-3">
              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">Cible de diffusion</label>
                <select
                  value={notifTarget}
                  onChange={(e) => setNotifTarget(e.target.value as any)}
                  className="w-full bg-[#0B0E14] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="ALL">📢 Tous les utilisateurs ({users.length})</option>
                  <option value="PREMIUM">⭐ Utilisateurs Premium VIP uniquement ({stats?.premiumCount || 0})</option>
                  <option value="FREE">👤 Utilisateurs FREE uniquement ({stats?.freeCount || 0})</option>
                  <option value="USER">🎯 Utilisateur spécifique par ID / Email</option>
                </select>
              </div>

              {notifTarget === 'USER' && (
                <div>
                  <label className="text-[11px] font-bold text-slate-400 block mb-1">ID Utilisateur cible</label>
                  <input
                    type="text"
                    value={notifTargetUserId}
                    onChange={(e) => setNotifTargetUserId(e.target.value)}
                    placeholder="Ex: usr_vip_02"
                    className="w-full bg-[#0B0E14] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              )}

              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">Titre de l'alerte</label>
                <input
                  type="text"
                  value={notifTitle}
                  onChange={(e) => setNotifTitle(e.target.value)}
                  placeholder="Ex: 🚨 ALERTE VALUE BET : Cotes boostées Serie A"
                  className="w-full bg-[#0B0E14] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">Message</label>
                <textarea
                  rows={3}
                  value={notifMessage}
                  onChange={(e) => setNotifMessage(e.target.value)}
                  placeholder="Rédigez votre message d'information ou de pronostic..."
                  className="w-full bg-[#0B0E14] border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                disabled={isSendingNotif || !notifTitle || !notifMessage}
                className="w-full py-3 rounded-xl bg-[#D4AF37] hover:bg-[#F59E0B] text-slate-950 font-black text-xs transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{isSendingNotif ? 'Diffusion en cours...' : 'Diffuser la Notification'}</span>
              </button>
            </form>
          </div>

          {/* Broadcast History */}
          <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-5 space-y-4">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-400" />
              <span>Historique des Diffusions ({notificationsHistory.length})</span>
            </h3>

            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
              {notificationsHistory.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-xs">Aucune notification envoyée</div>
              ) : (
                notificationsHistory.map((notif) => (
                  <div key={notif.id} className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/60 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{notif.title}</span>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-blue-500/20 text-blue-400">
                        {notif.target} ({notif.sent_count} reçus)
                      </span>
                    </div>
                    <p className="text-slate-300 text-[11px]">{notif.message}</p>
                    <div className="text-[10px] text-slate-500 font-mono pt-1">
                      Par {notif.admin_name} • {new Date(notif.created_at).toLocaleDateString('fr-FR')} {new Date(notif.created_at).toLocaleTimeString('fr-FR')}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 8. TAB: LOGS ADMIN (JOURNAL D'AUDIT) */}
      {/* ========================================================================= */}
      {activeTab === 'logs' && (
        <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-5 space-y-4">
          <div>
            <h2 className="text-base font-black text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-400" />
              <span>Journal des Actions Administrateur (Audit Trail)</span>
            </h2>
            <p className="text-xs text-slate-400">
              Historique inaltérable de chaque modification de compte, attribution de rôle et action système
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-[11px]">
                  <th className="py-2.5 px-3">Date / Heure</th>
                  <th className="py-2.5 px-3">Admin</th>
                  <th className="py-2.5 px-3">Action</th>
                  <th className="py-2.5 px-3">Cible</th>
                  <th className="py-2.5 px-3">Détails</th>
                  <th className="py-2.5 px-3 text-right">Résultat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {auditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-800/40 transition-all">
                    <td className="py-3 px-3 text-slate-400 font-mono text-[11px]">
                      {new Date(log.timestamp).toLocaleDateString('fr-FR')} • {new Date(log.timestamp).toLocaleTimeString('fr-FR')}
                    </td>
                    <td className="py-3 px-3 text-white font-bold">
                      {log.admin_name}
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-slate-800 text-slate-300">
                        {log.action}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-300 font-mono text-[11px]">
                      {log.target_user_email || log.target_user_id || 'Système'}
                    </td>
                    <td className="py-3 px-3 text-slate-300 text-[11px] max-w-xs truncate">
                      {log.details}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/20 text-emerald-400">
                        {log.result}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 9. TAB: SANTÉ & CONFIGURATION API */}
      {/* ========================================================================= */}
      {activeTab === 'settings' && (
        <div className="space-y-4">
          <div className="bg-[#111827]/90 border border-slate-800 rounded-3xl p-5 space-y-4">
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <Server className="w-5 h-5 text-emerald-400" />
                <span>État des Clés API & Flux en Direct</span>
              </h2>
              <p className="text-xs text-slate-400">
                Surveillance de la connectivité avec Football-Data.org, API-Football et Gemini AI
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Football-Data.org */}
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-white">FOOTBALL_DATA_API_KEY</span>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-emerald-500/20 text-emerald-400">
                    Source Primaire
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">
                  Clé: {apiHealth?.apis?.footballDataOrg?.maskedKey || 'Chargement...'}
                </div>
                <div className="text-xs text-emerald-400 font-bold">
                  {apiHealth?.apis?.footballDataOrg?.status || 'Vérification...'}
                </div>
              </div>

              {/* API-Football */}
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-white">API_FOOTBALL_KEY</span>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-blue-500/20 text-blue-400">
                    Source Secondaire
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">
                  Clé: {apiHealth?.apis?.apiFootball?.maskedKey || 'Non détectée'}
                </div>
                <div className="text-xs text-slate-300 font-bold">
                  {apiHealth?.apis?.apiFootball?.status || 'Inactive'}
                </div>
              </div>

              {/* Gemini AI */}
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-white">GEMINI_API_KEY</span>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-purple-500/20 text-purple-400">
                    Moteur IA
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 font-mono">
                  Clé: {apiHealth?.apis?.geminiAI?.maskedKey || 'Chargement...'}
                </div>
                <div className="text-xs text-purple-300 font-bold">
                  {apiHealth?.apis?.geminiAI?.status || 'Prêt pour synthèses'}
                </div>
              </div>
            </div>

            {/* Sync Status Details */}
            <div className="p-4 rounded-2xl bg-[#0B0E14] border border-slate-800 space-y-2">
              <span className="text-xs font-black text-white block">Statut du Moteur de Synchronisation Live</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                <div>Source: <span className="text-[#D4AF37] font-bold">{apiHealth?.syncStatus?.source || 'API'}</span></div>
                <div>Matchs Live: <span className="text-emerald-400 font-bold">{apiHealth?.syncStatus?.liveMatchesCount || 0}</span></div>
                <div>Fréquence: <span className="text-cyan-400 font-bold">{(apiHealth?.syncStatus?.syncIntervalMs || 10000) / 1000}s</span></div>
                <div>Connecté: <span className="text-emerald-400 font-bold">OUI</span></div>
              </div>
            </div>

            {/* Diagnostic Probe Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900/90 to-[#0B0E14] border border-slate-700/60 space-y-4 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className={`p-2 rounded-xl ${
                    diagnosticInfo?.isValid 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                      : diagnosticInfo?.isConfigured 
                      ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}>
                    <Activity className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-2">
                      <span>Sonde de Diagnostic API en Temps Réel</span>
                      {diagnosticInfo?.isValid && (
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/20 text-emerald-400">
                          Opérationnelle
                        </span>
                      )}
                      {diagnosticInfo?.isConfigured && !diagnosticInfo?.isValid && (
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-rose-500/20 text-rose-400">
                          Erreur Connectivité
                        </span>
                      )}
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      Vérifie instantanément la validité de la clé et la connectivité réseau sans charger l'ensemble des matchs
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={runDiagnosticProbe}
                  disabled={isProbingApi}
                  className="px-3.5 py-2 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-400 border border-cyan-500/30 text-xs font-bold transition flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isProbingApi ? 'animate-spin' : ''}`} />
                  <span>{isProbingApi ? 'Test en cours...' : 'Tester l\'API'}</span>
                </button>
              </div>

              {diagnosticInfo ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Status & Provider */}
                    <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
                      <div className="text-[10px] uppercase font-bold text-slate-500">Fournisseur Actif</div>
                      <div className="text-xs font-bold text-white flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${diagnosticInfo.isValid ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`} />
                        {diagnosticInfo.providerName}
                      </div>
                    </div>

                    {/* Latency */}
                    <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
                      <div className="text-[10px] uppercase font-bold text-slate-500">Temps de Réponse (Latence)</div>
                      <div className="text-xs font-mono font-bold text-cyan-400">
                        {diagnosticInfo.latencyMs !== undefined ? `⚡ ${diagnosticInfo.latencyMs} ms` : 'N/A'}
                      </div>
                    </div>

                    {/* Rate Limits */}
                    <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
                      <div className="text-[10px] uppercase font-bold text-slate-500">Quota / Requêtes Restantes</div>
                      <div className="text-xs font-mono font-bold text-[#D4AF37]">
                        {diagnosticInfo.rateLimit?.remaining !== undefined 
                          ? `${diagnosticInfo.rateLimit.remaining} requêtes dispo` 
                          : 'Standard'}
                      </div>
                    </div>
                  </div>

                  {/* Diagnostic Message */}
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-start gap-2.5">
                    <div className="text-xs text-slate-300 font-mono flex-1">
                      <span className="text-slate-500 mr-2">Résultat :</span>
                      <span className={diagnosticInfo.isValid ? 'text-emerald-400' : 'text-rose-400 font-semibold'}>
                        {diagnosticInfo.message}
                      </span>
                      {diagnosticInfo.testedEndpoint && (
                        <div className="text-[10px] text-slate-500 mt-1 font-mono">
                          Endpoint testé : {diagnosticInfo.testedEndpoint}
                        </div>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-500 font-mono whitespace-nowrap">
                      {new Date(diagnosticInfo.timestamp).toLocaleTimeString('fr-FR')}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-4 text-center text-xs text-slate-400">
                  Cliquez sur <strong className="text-cyan-400">« Tester l'API »</strong> pour lancer la sonde de diagnostic en temps réel.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* USER PROFILE DRAWER / MODAL (Detailed Section 6) */}
      {/* ========================================================================= */}
      {selectedUserDetail && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#111827] border border-slate-700 rounded-3xl max-w-2xl w-full p-6 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto">
            
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-lg font-black text-[#D4AF37]">
                  {selectedUserDetail.user.firstName.charAt(0)}
                </div>
                <div>
                  <h3 className="text-base font-black text-white">
                    {selectedUserDetail.user.firstName} {selectedUserDetail.user.lastName}
                  </h3>
                  <span className="text-xs text-slate-400 font-mono">{selectedUserDetail.user.email}</span>
                </div>
              </div>

              <button
                onClick={() => setSelectedUserDetail(null)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Profile Core Attributes Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 font-bold block">Téléphone</span>
                <span className="text-white font-semibold">{selectedUserDetail.user.phone || 'Non renseigné'}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 font-bold block">Pays</span>
                <span className="text-white font-semibold">{selectedUserDetail.user.country} ({selectedUserDetail.user.countryCode})</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 font-bold block">Date d'inscription</span>
                <span className="text-white font-mono text-[11px]">
                  {new Date(selectedUserDetail.user.createdAt).toLocaleDateString('fr-FR')}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 font-bold block">Dernière connexion</span>
                <span className="text-white font-mono text-[11px]">
                  {selectedUserDetail.user.lastLoginAt ? new Date(selectedUserDetail.user.lastLoginAt).toLocaleString('fr-FR') : 'Jamais'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 font-bold block">Rôle Actuel</span>
                <span className={`font-black ${
                  selectedUserDetail.user.role === 'ADMIN' ? 'text-[#D4AF37]' :
                  selectedUserDetail.user.role === 'PREMIUM' ? 'text-emerald-400' : 'text-slate-300'
                }`}>
                  {selectedUserDetail.user.role}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-[10px] text-slate-400 font-bold block">Statut Compte</span>
                <span className={`font-bold ${
                  selectedUserDetail.user.accountStatus === 'BLOCKED' ? 'text-rose-400' : 'text-emerald-400'
                }`}>
                  {selectedUserDetail.user.accountStatus}
                </span>
              </div>
            </div>

            {/* Engagement Metrics */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-2xl bg-blue-950/40 border border-blue-500/30">
                <span className="text-[10px] text-blue-300 font-bold block">Nombre Connexions</span>
                <span className="text-lg font-black font-mono text-white">{selectedUserDetail.loginsCount}</span>
              </div>
              <div className="p-3 rounded-2xl bg-cyan-950/40 border border-cyan-500/30">
                <span className="text-[10px] text-cyan-300 font-bold block">Matchs Consultés</span>
                <span className="text-lg font-black font-mono text-white">{selectedUserDetail.matchViewsCount}</span>
              </div>
              <div className="p-3 rounded-2xl bg-amber-950/40 border border-amber-500/30">
                <span className="text-[10px] text-amber-300 font-bold block">Analyses Vues</span>
                <span className="text-lg font-black font-mono text-white">{selectedUserDetail.analysesViewsCount}</span>
              </div>
            </div>

            {/* Recent Matches Viewed by this user */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-300 block">Derniers matchs consultés par cet utilisateur</span>
              <div className="space-y-1 max-h-32 overflow-y-auto pr-1">
                {selectedUserDetail.recentViewedMatches.length === 0 ? (
                  <div className="text-[11px] text-slate-500 italic">Aucun match consulté</div>
                ) : (
                  selectedUserDetail.recentViewedMatches.map((m, idx) => (
                    <div key={idx} className="p-2 rounded-xl bg-slate-900/40 text-xs flex justify-between text-slate-300">
                      <span>{m.matchTitle}</span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {new Date(m.timestamp).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Actions Footer */}
            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => handleResetPassword(selectedUserDetail.user.id)}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all"
              >
                Réinitialiser MDP
              </button>
              <button
                onClick={() => handleToggleBlock(selectedUserDetail.user.id, selectedUserDetail.user.accountStatus)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedUserDetail.user.accountStatus === 'BLOCKED'
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                    : 'bg-rose-600 hover:bg-rose-500 text-white'
                }`}
              >
                {selectedUserDetail.user.accountStatus === 'BLOCKED' ? 'Débloquer le compte' : 'Bloquer le compte'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
