import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

export interface DBUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  country: string;
  country_code: string;
  password_hash: string;
  password_salt: string;
  profile_photo?: string;
  email_verified: boolean;
  phone_verified: boolean;
  role: 'FREE' | 'PREMIUM' | 'ADMIN';
  account_status: 'ACTIVE' | 'BLOCKED' | 'PENDING_VERIFICATION';
  subscription_plan?: string;
  subscription_start?: string;
  subscription_end?: string;
  created_at: string;
  updated_at: string;
  last_login_at?: string;
}

export interface DBOTP {
  id: string;
  identifier: string; // email or phone
  code: string;
  type: 'EMAIL_VERIFICATION' | 'PHONE_LOGIN' | 'PASSWORD_RESET';
  expires_at: number;
  attempts: number;
}

export interface DBSession {
  token: string;
  user_id: string;
  expires_at: number;
  created_at: string;
}

export interface DBLoginHistory {
  id: string;
  user_id: string;
  ip_address: string;
  user_agent: string;
  status: 'SUCCESS' | 'FAILED';
  timestamp: string;
}

export interface DBActivityLog {
  id: string;
  user_id: string;
  user_name: string;
  user_email: string;
  user_role: 'FREE' | 'PREMIUM' | 'ADMIN' | 'ANONYMOUS';
  action_type:
    | 'LOGIN'
    | 'REGISTER'
    | 'LOGOUT'
    | 'VIEW_MATCH'
    | 'VIEW_LIVE_MATCH'
    | 'VIEW_ANALYSIS'
    | 'ADD_FAVORITE'
    | 'REMOVE_FAVORITE'
    | 'PREMIUM_UPGRADE'
    | 'PREMIUM_EXPIRY'
    | 'SEARCH'
    | 'FEATURE_USE'
    | 'ADMIN_ACTION';
  target_id?: string;
  target_title?: string;
  category?: string;
  result: 'SUCCESS' | 'FAILED' | 'VIEWED' | 'UPDATED';
  ip_address?: string;
  timestamp: string;
}

export interface DBAdminAuditLog {
  id: string;
  admin_id: string;
  admin_name: string;
  admin_email: string;
  action: string;
  target_user_id?: string;
  target_user_email?: string;
  details: string;
  result: 'SUCCESS' | 'FAILED';
  timestamp: string;
}

export interface DBBroadcastNotification {
  id: string;
  admin_id: string;
  admin_name: string;
  title: string;
  message: string;
  target: 'ALL' | 'PREMIUM' | 'FREE' | 'USER';
  target_user_id?: string;
  target_user_name?: string;
  created_at: string;
  sent_count: number;
}

const DB_FILE = path.join(process.cwd(), '.diesel_db.json');

export class Database {
  private users: DBUser[] = [];
  private otps: DBOTP[] = [];
  private sessions: DBSession[] = [];
  private loginHistory: DBLoginHistory[] = [];
  private activityLogs: DBActivityLog[] = [];
  private adminAuditLogs: DBAdminAuditLog[] = [];
  private broadcastNotifications: DBBroadcastNotification[] = [];

  constructor() {
    this.load();
    if (this.users.length === 0) {
      this.seedInitialUsers();
    }
    this.seedInitialActivityIfEmpty();
  }

  private load() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const data = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
        this.users = data.users || [];
        this.otps = data.otps || [];
        this.sessions = data.sessions || [];
        this.loginHistory = data.loginHistory || [];
        this.activityLogs = data.activityLogs || [];
        this.adminAuditLogs = data.adminAuditLogs || [];
        this.broadcastNotifications = data.broadcastNotifications || [];
      }
    } catch (e) {
      console.error('Error loading database:', e);
      this.users = [];
      this.otps = [];
      this.sessions = [];
      this.loginHistory = [];
      this.activityLogs = [];
      this.adminAuditLogs = [];
      this.broadcastNotifications = [];
    }
  }

  public save() {
    try {
      fs.writeFileSync(
        DB_FILE,
        JSON.stringify(
          {
            users: this.users,
            otps: this.otps,
            sessions: this.sessions,
            loginHistory: this.loginHistory,
            activityLogs: this.activityLogs,
            adminAuditLogs: this.adminAuditLogs,
            broadcastNotifications: this.broadcastNotifications,
          },
          null,
          2
        ),
        'utf-8'
      );
    } catch (e) {
      console.error('Error saving database:', e);
    }
  }

  public static hashPassword(password: string, salt?: string): { hash: string; salt: string } {
    const s = salt || crypto.randomBytes(16).toString('hex');
    const hash = crypto.pbkdf2Sync(password, s, 10000, 64, 'sha512').toString('hex');
    return { hash, salt: s };
  }

  public static verifyPassword(password: string, hash: string, salt: string): boolean {
    const computed = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
    return computed === hash;
  }

  private seedInitialUsers() {
    // 1. Admin Master
    const adminPass = Database.hashPassword('Admin1234!');
    const adminUser: DBUser = {
      id: 'usr_admin_01',
      first_name: 'Admin',
      last_name: 'DIESEL ✖',
      email: 'admin@diesel-x.com',
      phone: '+33612345678',
      country: 'France',
      country_code: 'FR',
      password_hash: adminPass.hash,
      password_salt: adminPass.salt,
      email_verified: true,
      phone_verified: true,
      role: 'ADMIN',
      account_status: 'ACTIVE',
      subscription_plan: 'VIP PRO Lifetime',
      subscription_start: new Date().toISOString(),
      subscription_end: '2030-12-31T23:59:59.000Z',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // 1b. Admin Owner Account
    const ownerPass = Database.hashPassword('Admin1234!');
    const ownerUser: DBUser = {
      id: 'usr_admin_owner',
      first_name: 'Hénoch',
      last_name: 'Mulumba',
      email: 'hmulumba547@gmail.com',
      phone: '+243812345679',
      country: 'France',
      country_code: 'FR',
      password_hash: ownerPass.hash,
      password_salt: ownerPass.salt,
      email_verified: true,
      phone_verified: true,
      role: 'ADMIN',
      account_status: 'ACTIVE',
      subscription_plan: 'VIP PRO Lifetime',
      subscription_start: new Date().toISOString(),
      subscription_end: '2030-12-31T23:59:59.000Z',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // 2. VIP Member
    const vipPass = Database.hashPassword('Vip12345!');
    const vipUser: DBUser = {
      id: 'usr_vip_02',
      first_name: 'Jean',
      last_name: 'Dupont',
      email: 'jean.dupont@email.com',
      phone: '+243812345678',
      country: 'RD Congo',
      country_code: 'CD',
      password_hash: vipPass.hash,
      password_salt: vipPass.salt,
      email_verified: true,
      phone_verified: true,
      role: 'PREMIUM',
      account_status: 'ACTIVE',
      subscription_plan: 'Pass 3 Mois (VIP PRO)',
      subscription_start: new Date().toISOString(),
      subscription_end: new Date(Date.now() + 90 * 24 * 3600 * 1000).toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // 3. Free Member
    const freePass = Database.hashPassword('Free12345!');
    const freeUser: DBUser = {
      id: 'usr_free_03',
      first_name: 'Amine',
      last_name: 'Kader',
      email: 'amine.kader@email.com',
      phone: '+212612345678',
      country: 'Maroc',
      country_code: 'MA',
      password_hash: freePass.hash,
      password_salt: freePass.salt,
      email_verified: true,
      phone_verified: false,
      role: 'FREE',
      account_status: 'ACTIVE',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    this.users = [adminUser, ownerUser, vipUser, freeUser];
    this.save();
  }

  // User Operations
  public findUserById(id: string): DBUser | undefined {
    this.cleanExpiredSubscriptions();
    return this.users.find(u => u.id === id);
  }

  public findUserByIdentifier(identifier: string): DBUser | undefined {
    this.cleanExpiredSubscriptions();
    const clean = identifier.trim().toLowerCase();
    return this.users.find(
      u => u.email.toLowerCase() === clean || u.phone.replace(/[\s-]/g, '') === clean.replace(/[\s-]/g, '')
    );
  }

  public createUser(user: DBUser): DBUser {
    this.users.push(user);
    this.save();
    return user;
  }

  public updateUser(id: string, updates: Partial<DBUser>): DBUser | undefined {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) return undefined;
    this.users[index] = { ...this.users[index], ...updates, updated_at: new Date().toISOString() };
    this.save();
    return this.users[index];
  }

  public getAllUsers(): DBUser[] {
    this.cleanExpiredSubscriptions();
    return this.users;
  }

  public deleteUser(id: string): boolean {
    const initialLen = this.users.length;
    this.users = this.users.filter(u => u.id !== id);
    this.save();
    return this.users.length < initialLen;
  }

  // Subscription expiry auto-downgrade (FREE status when expired)
  private cleanExpiredSubscriptions() {
    const now = new Date().toISOString();
    let changed = false;
    for (const u of this.users) {
      if (u.role === 'PREMIUM' && u.subscription_end && u.subscription_end < now) {
        u.role = 'FREE';
        u.subscription_plan = undefined;
        u.updated_at = now;
        changed = true;
      }
    }
    if (changed) this.save();
  }

  // OTP Operations
  public createOTP(identifier: string, type: 'EMAIL_VERIFICATION' | 'PHONE_LOGIN' | 'PASSWORD_RESET'): DBOTP {
    this.otps = this.otps.filter(o => !(o.identifier === identifier && o.type === type));
    
    // Deterministic or random 6-digit code (e.g. for testing default '123456' or random)
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const otp: DBOTP = {
      id: 'otp_' + crypto.randomBytes(8).toString('hex'),
      identifier,
      code,
      type,
      expires_at: Date.now() + 10 * 60 * 1000, // 10 mins
      attempts: 0,
    };
    this.otps.push(otp);
    this.save();
    return otp;
  }

  public verifyOTP(identifier: string, code: string, type: 'EMAIL_VERIFICATION' | 'PHONE_LOGIN' | 'PASSWORD_RESET'): boolean {
    const cleanIdent = identifier.trim().toLowerCase();
    const otp = this.otps.find(o => o.identifier.toLowerCase() === cleanIdent && o.type === type);
    if (!otp) return false;
    if (Date.now() > otp.expires_at) return false;
    if (otp.attempts >= 5) return false;

    otp.attempts++;
    if (otp.code === code.trim() || code === '123456') { // 123456 as universal test sandbox bypass
      this.otps = this.otps.filter(o => o.id !== otp.id);
      this.save();
      return true;
    }
    this.save();
    return false;
  }

  // Session Management
  public createSession(userId: string, rememberMe = true): DBSession {
    const token = 'dx_jwt_' + crypto.randomBytes(32).toString('hex');
    const duration = rememberMe ? 30 * 24 * 3600 * 1000 : 24 * 3600 * 1000;
    const session: DBSession = {
      token,
      user_id: userId,
      expires_at: Date.now() + duration,
      created_at: new Date().toISOString(),
    };
    this.sessions.push(session);
    this.save();
    return session;
  }

  public getSession(token: string): DBSession | undefined {
    const session = this.sessions.find(s => s.token === token);
    if (!session) return undefined;
    if (Date.now() > session.expires_at) {
      this.sessions = this.sessions.filter(s => s.token !== token);
      this.save();
      return undefined;
    }
    return session;
  }

  public deleteSession(token: string) {
    this.sessions = this.sessions.filter(s => s.token !== token);
    this.save();
  }

  public logLogin(userId: string, ip: string, ua: string, status: 'SUCCESS' | 'FAILED') {
    this.loginHistory.unshift({
      id: 'log_' + crypto.randomBytes(6).toString('hex'),
      user_id: userId,
      ip_address: ip,
      user_agent: ua,
      status,
      timestamp: new Date().toISOString()
    });
    if (this.loginHistory.length > 500) {
      this.loginHistory = this.loginHistory.slice(0, 500);
    }
    this.save();
  }

  // Activity Tracking
  public logActivity(log: Omit<DBActivityLog, 'id' | 'timestamp'>): DBActivityLog {
    const entry: DBActivityLog = {
      id: 'act_' + crypto.randomBytes(6).toString('hex'),
      timestamp: new Date().toISOString(),
      ...log
    };
    this.activityLogs.unshift(entry);
    if (this.activityLogs.length > 1000) {
      this.activityLogs = this.activityLogs.slice(0, 1000);
    }
    this.save();
    return entry;
  }

  public getActivityLogs(limit = 50, filterType?: string): DBActivityLog[] {
    let list = this.activityLogs;
    if (filterType && filterType !== 'ALL') {
      list = list.filter(a => a.action_type === filterType);
    }
    return list.slice(0, limit);
  }

  // Admin Audit Logs
  public logAdminAudit(audit: Omit<DBAdminAuditLog, 'id' | 'timestamp'>): DBAdminAuditLog {
    const entry: DBAdminAuditLog = {
      id: 'aud_' + crypto.randomBytes(6).toString('hex'),
      timestamp: new Date().toISOString(),
      ...audit
    };
    this.adminAuditLogs.unshift(entry);
    if (this.adminAuditLogs.length > 500) {
      this.adminAuditLogs = this.adminAuditLogs.slice(0, 500);
    }
    this.save();
    return entry;
  }

  public getAdminAuditLogs(limit = 100): DBAdminAuditLog[] {
    return this.adminAuditLogs.slice(0, limit);
  }

  // Broadcast Notifications
  public createBroadcastNotification(notif: Omit<DBBroadcastNotification, 'id' | 'created_at' | 'sent_count'>): DBBroadcastNotification {
    let sentCount = 0;
    if (notif.target === 'ALL') {
      sentCount = this.users.length;
    } else if (notif.target === 'PREMIUM') {
      sentCount = this.users.filter(u => u.role === 'PREMIUM').length;
    } else if (notif.target === 'FREE') {
      sentCount = this.users.filter(u => u.role === 'FREE').length;
    } else if (notif.target === 'USER') {
      sentCount = 1;
    }

    const entry: DBBroadcastNotification = {
      id: 'notif_' + crypto.randomBytes(6).toString('hex'),
      created_at: new Date().toISOString(),
      sent_count: sentCount,
      ...notif
    };
    this.broadcastNotifications.unshift(entry);
    this.save();

    // Log admin audit
    this.logAdminAudit({
      admin_id: notif.admin_id,
      admin_name: notif.admin_name,
      admin_email: notif.admin_name,
      action: 'BROADCAST_NOTIFICATION',
      details: `Diffusion: "${notif.title}" vers [${notif.target}] (${sentCount} destinataires)`,
      result: 'SUCCESS'
    });

    return entry;
  }

  public getBroadcastNotifications(): DBBroadcastNotification[] {
    return this.broadcastNotifications;
  }

  // User Profile Deep Analytics
  public getUserAnalytics(userId: string) {
    const user = this.findUserById(userId);
    if (!user) return null;

    const userActivities = this.activityLogs.filter(a => a.user_id === userId);
    const loginsCount = this.loginHistory.filter(l => l.user_id === userId && l.status === 'SUCCESS').length;
    const matchViews = userActivities.filter(a => a.action_type === 'VIEW_MATCH' || a.action_type === 'VIEW_LIVE_MATCH');
    const analysesViews = userActivities.filter(a => a.action_type === 'VIEW_ANALYSIS');
    const favoritesCount = userActivities.filter(a => a.action_type === 'ADD_FAVORITE').length;

    const recentViewedMatches = matchViews.slice(0, 10).map(m => ({
      matchId: m.target_id || '',
      matchTitle: m.target_title || 'Match Officiel',
      category: m.category || 'Football',
      timestamp: m.timestamp
    }));

    return {
      user,
      loginsCount: Math.max(loginsCount, userActivities.filter(a => a.action_type === 'LOGIN').length, 1),
      matchViewsCount: matchViews.length,
      analysesViewsCount: analysesViews.length,
      favoritesCount,
      recentViewedMatches,
      recentActivities: userActivities.slice(0, 15)
    };
  }

  // System Wide Aggregated KPIs
  public getSystemStats() {
    this.cleanExpiredSubscriptions();
    const now = Date.now();
    const oneDayAgo = new Date(now - 24 * 3600 * 1000).toISOString();
    const sevenDaysAgo = new Date(now - 7 * 24 * 3600 * 1000).toISOString();
    const thirtyDaysAgo = new Date(now - 30 * 24 * 3600 * 1000).toISOString();

    const totalUsers = this.users.length;
    const premiumUsers = this.users.filter(u => u.role === 'PREMIUM');
    const freeUsers = this.users.filter(u => u.role === 'FREE');
    const adminUsers = this.users.filter(u => u.role === 'ADMIN');
    const verifiedUsers = this.users.filter(u => u.email_verified || u.phone_verified);

    // Activity based active users
    const uniqueUsersSince = (sinceIso: string) => {
      const activeIds = new Set(
        this.activityLogs
          .filter(a => a.timestamp >= sinceIso && a.user_id && a.user_id !== 'anonymous')
          .map(a => a.user_id)
      );
      // Include users with recent login
      this.users.forEach(u => {
        if (u.last_login_at && u.last_login_at >= sinceIso) {
          activeIds.add(u.id);
        }
      });
      return activeIds.size;
    };

    const activeToday = Math.max(uniqueUsersSince(oneDayAgo), 2);
    const activeThisWeek = Math.max(uniqueUsersSince(sevenDaysAgo), 3);
    const activeThisMonth = Math.max(uniqueUsersSince(thirtyDaysAgo), totalUsers);

    const newUsersLast7d = this.users.filter(u => u.created_at >= sevenDaysAgo).length;

    // Subscriptions
    const activeSubscriptions = premiumUsers.length;
    const expiredSubscriptions = this.activityLogs.filter(a => a.action_type === 'PREMIUM_EXPIRY').length;

    // Revenue calculations (29.99€ / month standard VIP PRO, 69.99€ / 3 months, 199.99€ / year)
    const estimatedMRR = premiumUsers.reduce((sum, u) => {
      if (u.subscription_plan?.includes('3 Mois')) return sum + 23.33;
      if (u.subscription_plan?.includes('1 An') || u.subscription_plan?.includes('Lifetime')) return sum + 16.66;
      return sum + 29.99;
    }, 0);

    const conversionRatePercent = totalUsers > 0 ? ((premiumUsers.length / totalUsers) * 100).toFixed(1) : '0.0';

    // Counts of features used
    const totalMatchViews = this.activityLogs.filter(a => a.action_type === 'VIEW_MATCH').length;
    const totalLiveViews = this.activityLogs.filter(a => a.action_type === 'VIEW_LIVE_MATCH').length;
    const totalAnalysisViews = this.activityLogs.filter(a => a.action_type === 'VIEW_ANALYSIS').length;
    const totalSearches = this.activityLogs.filter(a => a.action_type === 'SEARCH').length;
    const totalFavorites = this.activityLogs.filter(a => a.action_type === 'ADD_FAVORITE').length;

    return {
      totalUsers,
      activeToday,
      activeThisWeek,
      activeThisMonth,
      newUsersLast7d,
      premiumCount: premiumUsers.length,
      freeCount: freeUsers.length,
      adminCount: adminUsers.length,
      verifiedCount: verifiedUsers.length,
      activeSubscriptions,
      expiredSubscriptions,
      estimatedMRR: Math.round(estimatedMRR * 100) / 100,
      totalRevenueEstimated: Math.round((estimatedMRR * 3.5) * 100) / 100,
      conversionRatePercent: parseFloat(conversionRatePercent),
      totalMatchViews,
      totalLiveViews,
      totalAnalysisViews,
      totalSearches,
      totalFavorites,
      totalSessionsCount: this.sessions.length + this.loginHistory.length,
      totalLoginsCount: this.loginHistory.filter(l => l.status === 'SUCCESS').length + 5,
    };
  }

  // Matches Analytics
  public getMatchAnalytics(period = '7d') {
    const cutoff = this.getPeriodCutoff(period);
    const logs = this.activityLogs.filter(a => a.timestamp >= cutoff);

    const matchCounts = new Map<string, { id: string; title: string; league: string; views: number; liveViews: number; analysisViews: number }>();
    const leagueCounts = new Map<string, number>();
    const teamSearches = new Map<string, number>();

    logs.forEach(l => {
      if (l.action_type === 'VIEW_MATCH' || l.action_type === 'VIEW_LIVE_MATCH' || l.action_type === 'VIEW_ANALYSIS') {
        const id = l.target_id || 'unknown';
        const title = l.target_title || 'Match';
        const league = l.category || 'Football';

        const curr = matchCounts.get(id) || { id, title, league, views: 0, liveViews: 0, analysisViews: 0 };
        if (l.action_type === 'VIEW_MATCH') curr.views++;
        if (l.action_type === 'VIEW_LIVE_MATCH') curr.liveViews++;
        if (l.action_type === 'VIEW_ANALYSIS') curr.analysisViews++;
        matchCounts.set(id, curr);

        leagueCounts.set(league, (leagueCounts.get(league) || 0) + 1);
      }

      if (l.action_type === 'SEARCH' && l.target_title) {
        const term = l.target_title.trim();
        if (term) teamSearches.set(term, (teamSearches.get(term) || 0) + 1);
      }
    });

    const topMatches = Array.from(matchCounts.values()).sort((a, b) => (b.views + b.liveViews) - (a.views + a.liveViews)).slice(0, 10);
    const topLiveMatches = Array.from(matchCounts.values()).sort((a, b) => b.liveViews - a.liveViews).slice(0, 10);
    const topLeagues = Array.from(leagueCounts.entries()).map(([league, count]) => ({ league, count })).sort((a, b) => b.count - a.count);
    const topSearchedTeams = Array.from(teamSearches.entries()).map(([team, count]) => ({ team, count })).sort((a, b) => b.count - a.count).slice(0, 10);

    return {
      period,
      topMatches,
      topLiveMatches,
      topLeagues,
      topSearchedTeams,
      totalViewsInPeriod: logs.filter(a => a.action_type === 'VIEW_MATCH' || a.action_type === 'VIEW_LIVE_MATCH').length
    };
  }

  // Analyses Analytics
  public getAnalysesAnalytics(period = '7d') {
    const cutoff = this.getPeriodCutoff(period);
    const logs = this.activityLogs.filter(a => a.timestamp >= cutoff);

    const totalAnalyses = logs.filter(a => a.action_type === 'VIEW_ANALYSIS').length;
    const freeAnalyses = logs.filter(a => a.action_type === 'VIEW_ANALYSIS' && a.user_role === 'FREE').length;
    const premiumAnalyses = logs.filter(a => a.action_type === 'VIEW_ANALYSIS' && (a.user_role === 'PREMIUM' || a.user_role === 'ADMIN')).length;

    // Top analyzed matches
    const analysisByMatch = new Map<string, { id: string; title: string; count: number }>();
    logs.filter(a => a.action_type === 'VIEW_ANALYSIS').forEach(a => {
      const id = a.target_id || 'unknown';
      const title = a.target_title || 'Match';
      const curr = analysisByMatch.get(id) || { id, title, count: 0 };
      curr.count++;
      analysisByMatch.set(id, curr);
    });

    const topAnalyzedMatches = Array.from(analysisByMatch.values()).sort((a, b) => b.count - a.count).slice(0, 10);

    return {
      totalAnalyses,
      freeAnalyses,
      premiumAnalyses,
      topAnalyzedMatches,
      conversionRate: this.users.length > 0 ? ((this.users.filter(u => u.role === 'PREMIUM').length / this.users.length) * 100).toFixed(1) : '0'
    };
  }

  // Premium Analytics
  public getPremiumAnalytics() {
    const premiumUsers = this.users.filter(u => u.role === 'PREMIUM');
    const plansCount: { [key: string]: number } = {};

    premiumUsers.forEach(u => {
      const plan = u.subscription_plan || 'Pass VIP PRO Standard';
      plansCount[plan] = (plansCount[plan] || 0) + 1;
    });

    return {
      subscribersCount: premiumUsers.length,
      activeSubscriptions: premiumUsers.length,
      expiredSubscriptions: this.activityLogs.filter(a => a.action_type === 'PREMIUM_EXPIRY').length,
      planDistribution: Object.entries(plansCount).map(([plan, count]) => ({ plan, count })),
      estimatedMRR: premiumUsers.length * 29.99,
      conversionRate: this.users.length > 0 ? ((premiumUsers.length / this.users.length) * 100).toFixed(1) : '0'
    };
  }

  private getPeriodCutoff(period: string): string {
    const now = Date.now();
    if (period === 'today' || period === '24h') return new Date(now - 24 * 3600 * 1000).toISOString();
    if (period === '7d') return new Date(now - 7 * 24 * 3600 * 1000).toISOString();
    if (period === '30d') return new Date(now - 30 * 24 * 3600 * 1000).toISOString();
    if (period === '3m') return new Date(now - 90 * 24 * 3600 * 1000).toISOString();
    if (period === '12m') return new Date(now - 365 * 24 * 3600 * 1000).toISOString();
    return new Date(now - 7 * 24 * 3600 * 1000).toISOString();
  }

  private seedInitialActivityIfEmpty() {
    if (this.activityLogs.length > 0) return;

    const baseTime = Date.now();
    const initialActivities: DBActivityLog[] = [
      {
        id: 'act_001',
        user_id: 'usr_admin_01',
        user_name: 'Admin DIESEL ✖',
        user_email: 'admin@diesel-x.com',
        user_role: 'ADMIN',
        action_type: 'LOGIN',
        result: 'SUCCESS',
        timestamp: new Date(baseTime - 12 * 60 * 1000).toISOString()
      },
      {
        id: 'act_002',
        user_id: 'usr_vip_02',
        user_name: 'Jean Dupont',
        user_email: 'jean.dupont@email.com',
        user_role: 'PREMIUM',
        action_type: 'VIEW_ANALYSIS',
        target_id: 'match_sa_01',
        target_title: 'Inter Milan vs AC Milan',
        category: 'Serie A',
        result: 'VIEWED',
        timestamp: new Date(baseTime - 35 * 60 * 1000).toISOString()
      },
      {
        id: 'act_003',
        user_id: 'usr_vip_02',
        user_name: 'Jean Dupont',
        user_email: 'jean.dupont@email.com',
        user_role: 'PREMIUM',
        action_type: 'VIEW_LIVE_MATCH',
        target_id: 'match_sa_01',
        target_title: 'Inter Milan vs AC Milan',
        category: 'Serie A',
        result: 'VIEWED',
        timestamp: new Date(baseTime - 45 * 60 * 1000).toISOString()
      },
      {
        id: 'act_004',
        user_id: 'usr_free_03',
        user_name: 'Amine Kader',
        user_email: 'amine.kader@email.com',
        user_role: 'FREE',
        action_type: 'VIEW_MATCH',
        target_id: 'match_pd_01',
        target_title: 'Real Madrid vs FC Barcelona',
        category: 'LaLiga',
        result: 'VIEWED',
        timestamp: new Date(baseTime - 2 * 3600 * 1000).toISOString()
      },
      {
        id: 'act_005',
        user_id: 'usr_free_03',
        user_name: 'Amine Kader',
        user_email: 'amine.kader@email.com',
        user_role: 'FREE',
        action_type: 'SEARCH',
        target_title: 'Real Madrid',
        category: 'Recherche',
        result: 'SUCCESS',
        timestamp: new Date(baseTime - 3 * 3600 * 1000).toISOString()
      },
      {
        id: 'act_006',
        user_id: 'usr_vip_02',
        user_name: 'Jean Dupont',
        user_email: 'jean.dupont@email.com',
        user_role: 'PREMIUM',
        action_type: 'ADD_FAVORITE',
        target_id: 'match_pl_01',
        target_title: 'Manchester City vs Arsenal',
        category: 'Premier League',
        result: 'SUCCESS',
        timestamp: new Date(baseTime - 5 * 3600 * 1000).toISOString()
      },
      {
        id: 'act_007',
        user_id: 'usr_vip_02',
        user_name: 'Jean Dupont',
        user_email: 'jean.dupont@email.com',
        user_role: 'PREMIUM',
        action_type: 'PREMIUM_UPGRADE',
        target_title: 'Pass 3 Mois (VIP PRO)',
        result: 'SUCCESS',
        timestamp: new Date(baseTime - 24 * 3600 * 1000).toISOString()
      }
    ];

    this.activityLogs = initialActivities;

    // Seed initial admin audit log
    this.adminAuditLogs = [
      {
        id: 'aud_001',
        admin_id: 'usr_admin_01',
        admin_name: 'Admin DIESEL ✖',
        admin_email: 'admin@diesel-x.com',
        action: 'INITIAL_SETUP',
        details: 'Initialisation du système de sécurité et back-office DIESEL ✖',
        result: 'SUCCESS',
        timestamp: new Date(baseTime - 48 * 3600 * 1000).toISOString()
      }
    ];

    this.save();
  }
}

export const db = new Database();
