import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import crypto from 'crypto';
import { createServer as createViteServer } from 'vite';
import { db, DBUser, Database } from './server/db';
import { footballService } from './server/footballService';
import { geminiFootballService } from './server/geminiService';

dotenv.config();

function formatUserResponse(u: DBUser) {
  return {
    id: u.id,
    firstName: u.first_name,
    lastName: u.last_name,
    email: u.email,
    phone: u.phone,
    country: u.country,
    countryCode: u.country_code,
    profilePhoto: u.profile_photo,
    emailVerified: u.email_verified,
    phoneVerified: u.phone_verified,
    role: u.role,
    accountStatus: u.account_status,
    subscription: u.subscription_plan ? {
      planId: 'plan_custom',
      planName: u.subscription_plan,
      startDate: u.subscription_start || u.created_at,
      endDate: u.subscription_end || '',
      isActive: u.role === 'PREMIUM' || u.role === 'ADMIN',
      autoRenew: true,
      pricePaid: 34.99,
      currency: 'EUR'
    } : undefined,
    createdAt: u.created_at,
    updatedAt: u.updated_at,
    lastLoginAt: u.last_login_at
  };
}

// Authentication Middleware
function authMiddleware(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Session non authentifiée' });
  }

  const token = authHeader.split(' ')[1];
  const session = db.getSession(token);
  if (!session) {
    return res.status(401).json({ success: false, message: 'Session expirée ou invalide' });
  }

  const user = db.findUserById(session.user_id);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Utilisateur introuvable' });
  }

  if (user.account_status === 'BLOCKED') {
    return res.status(403).json({ success: false, message: 'Ce compte est suspendu par un administrateur' });
  }

  (req as any).user = user;
  (req as any).session = session;
  next();
}

// Admin only middleware
function adminMiddleware(req: express.Request, res: express.Response, next: express.NextFunction) {
  const user = (req as any).user as DBUser;
  if (!user || user.role !== 'ADMIN') {
    return res.status(403).json({ success: false, message: 'Accès réservé aux administrateurs' });
  }
  next();
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health API
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'DIESEL ✖ Football Intelligence & Auth API',
      version: '1.0.0',
      timestamp: new Date().toISOString()
    });
  });

  // ==========================================
  // FOOTBALL INTELLIGENCE & REAL-TIME API ROUTES
  // ==========================================

  // 1. GET COMPETITIONS
  app.get('/api/football/competitions', (req, res) => {
    try {
      const competitions = footballService.getCompetitions();
      res.json({ success: true, competitions });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur lors de la récupération des compétitions' });
    }
  });

  // 2. GET API PROVIDER METADATA
  app.get('/api/football/provider-info', (req, res) => {
    res.json({
      success: true,
      provider: {
        name: 'Football-Data.org API v4 & API-Football v3',
        documentation: 'https://www.football-data.org/documentation/api',
        coveredCompetitions: [
          { name: 'Serie A', country: 'Italie', code: 'SA', id: 2019 },
          { name: 'LaLiga', country: 'Espagne', code: 'PD', id: 2014 },
          { name: 'Ligue 1', country: 'France', code: 'FL1', id: 2015 },
          { name: 'Premier League', country: 'Angleterre', code: 'PL', id: 2021 },
          { name: 'UEFA Champions League', country: 'Europe', code: 'CL', id: 2001 }
        ],
        liveData: true,
        updateFrequency: '10 secondes',
        rateLimits: '10 req/min (Free) / Illimité (Pro)',
        cost: '0€ (Tier Free Dev), 15€/mois (Pro Standard)',
        competitionIds: {
          SERIE_A_ID: 'SA',
          LALIGA_ID: 'PD',
          LIGUE_1_ID: 'FL1',
          PREMIER_LEAGUE_ID: 'PL',
          CHAMPIONS_LEAGUE_ID: 'CL'
        }
      }
    });
  });

  // 3. GET MATCHES (supports ?competition=&filter=&date=&search=)
  app.get('/api/football/matches', async (req, res) => {
    try {
      const competition = req.query.competition as string | undefined;
      const filter = req.query.filter as string | undefined;
      const date = req.query.date as string | undefined;
      const search = req.query.search as string | undefined;

      const result = await footballService.getMatches({ competition, filter, date, search });
      
      if (result.matches.length === 0 && result.error) {
        return res.status(200).json({
          success: false,
          error: result.error,
          message: 'Les données football sont momentanément indisponibles.',
          provider: result.provider,
          count: 0,
          matches: []
        });
      }

      res.json({
        success: true,
        provider: result.provider,
        count: result.matches.length,
        matches: result.matches
      });
    } catch (e: any) {
      res.status(500).json({
        success: false,
        error: 'API_UNAVAILABLE',
        message: 'Les données football sont momentanément indisponibles.',
        provider: 'NONE',
        count: 0,
        matches: []
      });
    }
  });

  // REAL-TIME SSE LIVE STREAM
  app.get('/api/football/live-stream', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const unsubscribe = footballService.subscribeLiveStream(res);

    req.on('close', () => {
      unsubscribe();
    });
  });

  // GET REAL-TIME NOTIFICATIONS
  app.get('/api/football/notifications', (req, res) => {
    try {
      const notifications = footballService.getNotifications();
      res.json({ success: true, count: notifications.length, notifications });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur récupération notifications' });
    }
  });

  // GET SYNC STATUS
  app.get('/api/football/sync-status', (req, res) => {
    try {
      const status = footballService.getSyncStatus();
      res.json({ success: true, status });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur statut synchronisation' });
    }
  });

  // GET LIGHTWEIGHT API HEALTH DIAGNOSTIC PROBE
  app.get('/api/football/diagnostic', async (req, res) => {
    try {
      const diagnostic = await footballService.probeApiHealth();
      res.json({ success: true, diagnostic });
    } catch (e: any) {
      res.status(500).json({
        success: false,
        diagnostic: {
          isConfigured: false,
          isValid: false,
          provider: 'NONE',
          providerName: 'Erreur Serveur',
          message: e.message || 'Erreur lors du diagnostic de l\'API',
          timestamp: Date.now()
        }
      });
    }
  });

  // FORCE IMMEDIATE SYNC TRIGGER
  app.post('/api/football/sync-now', async (req, res) => {
    try {
      const result = await footballService.executeLiveSyncCycle();
      res.json({ success: true, message: 'Synchronisation réelle effectuée avec succès', result });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur déclenchement synchronisation' });
    }
  });

  // 4. GET MATCH BY ID
  app.get('/api/football/matches/:id', async (req, res) => {
    try {
      const match = await footballService.getMatchById(req.params.id);
      if (!match) {
        return res.status(404).json({ success: false, message: 'Match introuvable ou momentanément indisponible' });
      }
      res.json({ success: true, match });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur lors de la récupération du match' });
    }
  });

  // 4b. SEARCH TEAMS FOR AUTOCOMPLETE
  app.get('/api/football/teams/search', (req, res) => {
    try {
      const query = (req.query.q as string) || '';
      const competition = req.query.competition as string | undefined;
      const teams = footballService.searchTeams(query, competition);
      res.json({ success: true, count: teams.length, teams });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur recherche équipes', teams: [] });
    }
  });

  // 4c. VERIFY & FIND REAL MATCH PROPOSED BY USER
  app.post('/api/football/matches/verify-and-find', async (req, res) => {
    try {
      const { homeTeamName, awayTeamName, competition, date } = req.body || {};
      const result = await footballService.verifyAndFindMatch({
        homeTeamName,
        awayTeamName,
        competition,
        date
      });
      res.json(result);
    } catch (e: any) {
      res.status(500).json({
        success: false,
        found: false,
        errorType: 'API_ERROR',
        message: 'Cette rencontre n\'a pas été trouvée dans les données disponibles.'
      });
    }
  });

  // 4d. RECORD USER ANALYSIS REQUEST
  app.post('/api/football/analysis-requests', (req, res) => {
    try {
      const recorded = footballService.recordAnalysisRequest(req.body);
      res.json({ success: true, request: recorded });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur enregistrement demande analyse' });
    }
  });

  // 4e. GET USER ANALYSIS REQUESTS HISTORY
  app.get('/api/football/analysis-requests', (req, res) => {
    try {
      const userId = req.query.userId as string | undefined;
      const requests = footballService.getAnalysisRequests(userId);
      res.json({ success: true, count: requests.length, requests });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur historique demandes', requests: [] });
    }
  });

  // 4f. ADMIN: GET ANALYSIS REQUESTS STATS & SETTINGS
  app.get('/api/admin/analysis-requests/stats', (req, res) => {
    try {
      const stats = footballService.getAnalysisRequestStats();
      res.json({ success: true, stats });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur stats demandes analyse' });
    }
  });

  app.get('/api/admin/analysis-requests/settings', (req, res) => {
    try {
      const settings = footballService.getAnalysisSettings();
      res.json({ success: true, settings });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur configuration analyse' });
    }
  });

  app.put('/api/admin/analysis-requests/settings', (req, res) => {
    try {
      const updated = footballService.updateAnalysisSettings(req.body);
      res.json({ success: true, settings: updated, message: 'Règles d\'accès mises à jour' });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur mise à jour configuration' });
    }
  });


  // 5. GEMINI AI MATCH TACTICAL EXPLANATION / ANALYSIS (ONLY ON REAL DATA)
  app.post('/api/football/matches/:id/ai-analysis', async (req, res) => {
    try {
      const match = await footballService.getMatchById(req.params.id);
      if (!match) {
        return res.status(404).json({ success: false, message: 'Match non trouvé' });
      }

      const aiAnalysis = await geminiFootballService.analyzeMatch(match);
      if (!aiAnalysis) {
        return res.status(200).json({
          success: false,
          message: 'Analyse IA tactique non disponible (clé GEMINI_API_KEY requise)',
          analysis: null
        });
      }

      res.json({ success: true, analysis: aiAnalysis });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur analyse IA' });
    }
  });

  // 6. GET STANDINGS FOR A COMPETITION
  app.get('/api/football/standings/:competitionId', async (req, res) => {
    try {
      const standings = await footballService.getStandings(req.params.competitionId);
      res.json({
        success: true,
        competitionId: req.params.competitionId,
        standings
      });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur lors de la récupération du classement' });
    }
  });

  // 5. ADMIN TOGGLE COMPETITION
  app.post('/api/admin/competitions/toggle', authMiddleware, adminMiddleware, (req, res) => {
    try {
      const { competitionId, active } = req.body;
      footballService.toggleCompetitionStatus(competitionId, !!active);
      res.json({ success: true, message: `Compétition ${competitionId} mise à jour avec succès` });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur mise à jour compétition' });
    }
  });

  // ==========================================
  // AUTHENTICATION ROUTES
  // ==========================================

  // 1. REGISTER
  app.post('/api/auth/register', (req, res) => {
    try {
      const { firstName, lastName, email, phone, country, countryCode, password, confirmPassword, acceptTerms } = req.body;

      if (!firstName || !lastName || !email || !password) {
        return res.status(400).json({ success: false, message: 'Veuillez remplir tous les champs obligatoires.' });
      }

      if (!acceptTerms) {
        return res.status(400).json({ success: false, message: "Veuillez accepter les conditions d'utilisation." });
      }

      if (password !== confirmPassword) {
        return res.status(400).json({ success: false, message: 'Les mots de passe ne correspondent pas.' });
      }

      if (password.length < 6) {
        return res.status(400).json({ success: false, message: 'Le mot de passe doit comporter au moins 6 caractères.' });
      }

      // Check existing email or phone
      const existingEmail = db.findUserByIdentifier(email);
      if (existingEmail) {
        return res.status(400).json({ success: false, message: 'Cette adresse email est déjà associée à un compte.' });
      }

      if (phone) {
        const existingPhone = db.findUserByIdentifier(phone);
        if (existingPhone) {
          return res.status(400).json({ success: false, message: 'Ce numéro de téléphone est déjà utilisé.' });
        }
      }

      const { hash, salt } = Database.hashPassword(password);
      const newUser: DBUser = {
        id: 'usr_' + crypto.randomBytes(8).toString('hex'),
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        email: email.trim().toLowerCase(),
        phone: (phone || '').trim(),
        country: country || 'France',
        country_code: countryCode || 'FR',
        password_hash: hash,
        password_salt: salt,
        email_verified: false,
        phone_verified: false,
        role: 'FREE',
        account_status: 'ACTIVE',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      db.createUser(newUser);

      // Generate verification OTP
      const emailOtp = db.createOTP(newUser.email, 'EMAIL_VERIFICATION');

      const session = db.createSession(newUser.id, true);
      db.logLogin(newUser.id, req.ip || '', req.headers['user-agent'] || '', 'SUCCESS');
      db.logActivity({
        user_id: newUser.id,
        user_name: `${newUser.first_name} ${newUser.last_name}`,
        user_email: newUser.email,
        user_role: newUser.role,
        action_type: 'REGISTER',
        result: 'SUCCESS',
        ip_address: req.ip
      });

      res.status(201).json({
        success: true,
        message: 'Compte créé avec succès. Veuillez vérifier votre adresse email.',
        requiresEmailVerification: true,
        otpDemoCode: emailOtp.code, // Returned for dev testing simulation
        session: {
          token: session.token,
          refreshToken: 'rf_' + session.token,
          expiresAt: session.expires_at,
          user: formatUserResponse(newUser)
        }
      });
    } catch (e: any) {
      res.status(500).json({ success: false, message: e.message || 'Erreur lors de la création du compte.' });
    }
  });

  // 2. LOGIN (Email/Phone + Password)
  app.post('/api/auth/login', (req, res) => {
    try {
      const { identifier, password, rememberMe } = req.body;

      if (!identifier || !password) {
        return res.status(400).json({ success: false, message: 'Veuillez renseigner votre identifiant et mot de passe.' });
      }

      const user = db.findUserByIdentifier(identifier);
      if (!user) {
        return res.status(401).json({ success: false, message: 'Aucun compte ne correspond à ces informations.' });
      }

      if (user.account_status === 'BLOCKED') {
        return res.status(403).json({ success: false, message: 'Ce compte a été suspendu par un administrateur.' });
      }

      const isValid = Database.verifyPassword(password, user.password_hash, user.password_salt);
      if (!isValid) {
        db.logLogin(user.id, req.ip || '', req.headers['user-agent'] || '', 'FAILED');
        return res.status(401).json({ success: false, message: 'Email ou mot de passe incorrect.' });
      }

      const session = db.createSession(user.id, rememberMe !== false);
      db.updateUser(user.id, { last_login_at: new Date().toISOString() });
      db.logLogin(user.id, req.ip || '', req.headers['user-agent'] || '', 'SUCCESS');
      db.logActivity({
        user_id: user.id,
        user_name: `${user.first_name} ${user.last_name}`,
        user_email: user.email,
        user_role: user.role,
        action_type: 'LOGIN',
        result: 'SUCCESS',
        ip_address: req.ip
      });

      res.json({
        success: true,
        message: 'Connexion réussie',
        session: {
          token: session.token,
          refreshToken: 'rf_' + session.token,
          expiresAt: session.expires_at,
          user: formatUserResponse(user)
        }
      });
    } catch (e: any) {
      res.status(500).json({ success: false, message: e.message || 'Erreur de connexion' });
    }
  });

  // 3. SEND OTP (Phone Login or Email Verification)
  app.post('/api/auth/send-otp', (req, res) => {
    try {
      const { identifier, type } = req.body; // type: 'PHONE_LOGIN' | 'EMAIL_VERIFICATION' | 'PASSWORD_RESET'
      if (!identifier) {
        return res.status(400).json({ success: false, message: 'Identifiant requis' });
      }

      const otpType = type || 'PHONE_LOGIN';
      const otp = db.createOTP(identifier, otpType);

      res.json({
        success: true,
        message: `Code de vérification envoyé à ${identifier}`,
        demoCode: otp.code, // Provided for instant sandbox demo testing
        expiresInSeconds: 600
      });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur envoi OTP' });
    }
  });

  // 4. VERIFY OTP (Phone Login or Account Activation)
  app.post('/api/auth/verify-otp', (req, res) => {
    try {
      const { identifier, code, type, firstName, country, countryCode } = req.body;
      if (!identifier || !code) {
        return res.status(400).json({ success: false, message: 'Identifiant et code requis.' });
      }

      const otpType = type || 'PHONE_LOGIN';
      const isValid = db.verifyOTP(identifier, code, otpType);

      if (!isValid) {
        return res.status(400).json({ success: false, message: 'Code de vérification incorrect ou expiré.' });
      }

      // If phone login, find or create user
      let user = db.findUserByIdentifier(identifier);
      if (!user) {
        const dummyPass = Database.hashPassword(crypto.randomBytes(12).toString('hex'));
        user = db.createUser({
          id: 'usr_' + crypto.randomBytes(8).toString('hex'),
          first_name: firstName || 'Utilisateur',
          last_name: 'DIESEL ✖',
          email: `${identifier.replace(/[^a-zA-Z0-9]/g, '')}@phone.diesel-x.com`,
          phone: identifier,
          country: country || 'International',
          country_code: countryCode || 'INT',
          password_hash: dummyPass.hash,
          password_salt: dummyPass.salt,
          email_verified: false,
          phone_verified: true,
          role: 'FREE',
          account_status: 'ACTIVE',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
      } else {
        if (otpType === 'EMAIL_VERIFICATION') {
          db.updateUser(user.id, { email_verified: true });
          user.email_verified = true;
        } else if (otpType === 'PHONE_LOGIN') {
          db.updateUser(user.id, { phone_verified: true });
          user.phone_verified = true;
        }
      }

      const session = db.createSession(user.id, true);
      db.logLogin(user.id, req.ip || '', req.headers['user-agent'] || '', 'SUCCESS');

      res.json({
        success: true,
        message: 'Authentification réussie',
        session: {
          token: session.token,
          refreshToken: 'rf_' + session.token,
          expiresAt: session.expires_at,
          user: formatUserResponse(user)
        }
      });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur vérification OTP' });
    }
  });

  // 5. FORGOT PASSWORD REQUEST
  app.post('/api/auth/forgot-password', (req, res) => {
    try {
      const { identifier } = req.body;
      if (!identifier) {
        return res.status(400).json({ success: false, message: 'Veuillez entrer votre adresse email ou téléphone.' });
      }

      const user = db.findUserByIdentifier(identifier);
      if (!user) {
        // Return generic success for privacy security
        return res.json({
          success: true,
          message: 'Si un compte correspond à ces informations, un code de réinitialisation vous a été envoyé.'
        });
      }

      const otp = db.createOTP(identifier, 'PASSWORD_RESET');
      res.json({
        success: true,
        message: 'Un code de réinitialisation a été généré.',
        demoCode: otp.code
      });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur demande réinitialisation' });
    }
  });

  // 6. RESET PASSWORD WITH CODE
  app.post('/api/auth/reset-password', (req, res) => {
    try {
      const { identifier, code, newPassword } = req.body;
      if (!identifier || !code || !newPassword) {
        return res.status(400).json({ success: false, message: 'Tous les champs sont requis.' });
      }

      if (newPassword.length < 6) {
        return res.status(400).json({ success: false, message: 'Le mot de passe doit comporter au moins 6 caractères.' });
      }

      const isValid = db.verifyOTP(identifier, code, 'PASSWORD_RESET');
      if (!isValid) {
        return res.status(400).json({ success: false, message: 'Code de sécurité invalide ou expiré.' });
      }

      const user = db.findUserByIdentifier(identifier);
      if (!user) {
        return res.status(404).json({ success: false, message: 'Compte introuvable.' });
      }

      const { hash, salt } = Database.hashPassword(newPassword);
      db.updateUser(user.id, { password_hash: hash, password_salt: salt });

      res.json({
        success: true,
        message: 'Votre mot de passe a été réinitialisé avec succès. Vous pouvez maintenant vous connecter.'
      });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur réinitialisation mot de passe' });
    }
  });

  // 7. CURRENT USER (GET /auth/me)
  app.get('/api/auth/me', authMiddleware, (req, res) => {
    const user = (req as any).user as DBUser;
    res.json({
      success: true,
      user: formatUserResponse(user)
    });
  });

  // 8. UPDATE PROFILE
  app.put('/api/auth/profile', authMiddleware, (req, res) => {
    try {
      const user = (req as any).user as DBUser;
      const { firstName, lastName, phone, country, countryCode, profilePhoto } = req.body;

      const updated = db.updateUser(user.id, {
        first_name: firstName !== undefined ? firstName : user.first_name,
        last_name: lastName !== undefined ? lastName : user.last_name,
        phone: phone !== undefined ? phone : user.phone,
        country: country !== undefined ? country : user.country,
        country_code: countryCode !== undefined ? countryCode : user.country_code,
        profile_photo: profilePhoto !== undefined ? profilePhoto : user.profile_photo
      });

      res.json({
        success: true,
        message: 'Profil mis à jour',
        user: updated ? formatUserResponse(updated) : undefined
      });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur mise à jour profil' });
    }
  });

  // 9. LOGOUT
  app.post('/api/auth/logout', authMiddleware, (req, res) => {
    const user = (req as any).user as DBUser;
    const session = (req as any).session;
    if (session) {
      db.deleteSession(session.token);
    }
    if (user) {
      db.logActivity({
        user_id: user.id,
        user_name: `${user.first_name} ${user.last_name}`,
        user_email: user.email,
        user_role: user.role,
        action_type: 'LOGOUT',
        result: 'SUCCESS'
      });
    }
    res.json({ success: true, message: 'Déconnexion réussie' });
  });

  // ==========================================
  // CLIENT EVENT TRACKING (Analytics Ingestion)
  // ==========================================
  app.post('/api/analytics/event', (req, res) => {
    try {
      const { actionType, targetId, targetTitle, category, result } = req.body;
      let userId = 'anonymous';
      let userName = 'Visiteur Anonyme';
      let userEmail = 'visiteur@diesel-x.com';
      let userRole: 'FREE' | 'PREMIUM' | 'ADMIN' | 'ANONYMOUS' = 'ANONYMOUS';

      // Check if session token present in headers
      const authHeader = req.headers.authorization;
      if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.split(' ')[1];
        const session = db.getSession(token);
        if (session) {
          const user = db.findUserById(session.user_id);
          if (user) {
            userId = user.id;
            userName = `${user.first_name} ${user.last_name}`;
            userEmail = user.email;
            userRole = user.role;
          }
        }
      }

      if (actionType) {
        db.logActivity({
          user_id: userId,
          user_name: userName,
          user_email: userEmail,
          user_role: userRole,
          action_type: actionType,
          target_id: targetId,
          target_title: targetTitle,
          category: category,
          result: result || 'VIEWED',
          ip_address: req.ip
        });
      }

      res.json({ success: true });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur tracking event' });
    }
  });

  // ==========================================
  // ADMIN ROUTES (Protected by authMiddleware + adminMiddleware)
  // ==========================================

  // 10. ADMIN DASHBOARD STATS (Aggregated Real KPIs)
  app.get('/api/admin/stats', authMiddleware, adminMiddleware, (req, res) => {
    try {
      const stats = db.getSystemStats();
      res.json({
        success: true,
        stats
      });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur récupération statistiques admin' });
    }
  });

  // 11. ADMIN RECENT ACTIVITY STREAM
  app.get('/api/admin/activity', authMiddleware, adminMiddleware, (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const filter = req.query.filter as string | undefined;
      const activities = db.getActivityLogs(limit, filter);

      res.json({
        success: true,
        count: activities.length,
        activities
      });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur récupération activités' });
    }
  });

  // 12. LIST & SEARCH USERS (Admin Only)
  app.get('/api/admin/users', authMiddleware, adminMiddleware, (req, res) => {
    try {
      let users = db.getAllUsers();
      const q = (req.query.q as string || '').toLowerCase().trim();
      const roleFilter = req.query.role as string | undefined;
      const statusFilter = req.query.status as string | undefined;

      if (q) {
        users = users.filter(u =>
          u.first_name.toLowerCase().includes(q) ||
          u.last_name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.phone.includes(q) ||
          u.country.toLowerCase().includes(q)
        );
      }

      if (roleFilter && roleFilter !== 'ALL') {
        users = users.filter(u => u.role === roleFilter);
      }

      if (statusFilter && statusFilter !== 'ALL') {
        users = users.filter(u => u.account_status === statusFilter);
      }

      res.json({
        success: true,
        count: users.length,
        users: users.map(formatUserResponse)
      });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur liste utilisateurs' });
    }
  });

  // 13. GET SINGLE USER PROFILE WITH ACTIVITY & ANALYTICS
  app.get('/api/admin/users/:id', authMiddleware, adminMiddleware, (req, res) => {
    try {
      const targetId = req.params.id;
      const analytics = db.getUserAnalytics(targetId);
      if (!analytics) {
        return res.status(404).json({ success: false, message: 'Utilisateur non trouvé' });
      }

      res.json({
        success: true,
        user: formatUserResponse(analytics.user),
        analytics: {
          loginsCount: analytics.loginsCount,
          matchViewsCount: analytics.matchViewsCount,
          analysesViewsCount: analytics.analysesViewsCount,
          favoritesCount: analytics.favoritesCount,
          recentViewedMatches: analytics.recentViewedMatches,
          recentActivities: analytics.recentActivities
        }
      });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur détail utilisateur' });
    }
  });

  // 14. UPDATE USER (Admin Only - Role, Status, Subscription)
  app.put('/api/admin/users/:id', authMiddleware, adminMiddleware, (req, res) => {
    try {
      const targetId = req.params.id;
      const admin = (req as any).user as DBUser;
      const { role, accountStatus, subscriptionPlan, subscriptionEnd } = req.body;

      const userBefore = db.findUserById(targetId);
      if (!userBefore) {
        return res.status(404).json({ success: false, message: 'Utilisateur non trouvé' });
      }

      const updates: Partial<DBUser> = {};
      if (role) updates.role = role;
      if (accountStatus) updates.account_status = accountStatus;
      if (subscriptionPlan !== undefined) updates.subscription_plan = subscriptionPlan;
      if (subscriptionEnd !== undefined) updates.subscription_end = subscriptionEnd;

      if (role === 'PREMIUM' && !subscriptionEnd && !userBefore.subscription_end) {
        updates.subscription_end = new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString();
      }

      const updated = db.updateUser(targetId, updates);

      // Audit log
      const detailsList: string[] = [];
      if (role && role !== userBefore.role) detailsList.push(`Rôle: ${userBefore.role} -> ${role}`);
      if (accountStatus && accountStatus !== userBefore.account_status) detailsList.push(`Statut: ${userBefore.account_status} -> ${accountStatus}`);
      if (subscriptionPlan && subscriptionPlan !== userBefore.subscription_plan) detailsList.push(`Plan: ${subscriptionPlan}`);

      db.logAdminAudit({
        admin_id: admin.id,
        admin_name: `${admin.first_name} ${admin.last_name}`,
        admin_email: admin.email,
        action: 'UPDATE_USER',
        target_user_id: userBefore.id,
        target_user_email: userBefore.email,
        details: detailsList.join(', ') || 'Modification du compte utilisateur',
        result: 'SUCCESS'
      });

      res.json({
        success: true,
        message: 'Utilisateur mis à jour avec succès',
        user: updated ? formatUserResponse(updated) : undefined
      });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur mise à jour utilisateur' });
    }
  });

  // 15. ADMIN RESET USER PASSWORD
  app.post('/api/admin/users/:id/reset-password', authMiddleware, adminMiddleware, (req, res) => {
    try {
      const targetId = req.params.id;
      const admin = (req as any).user as DBUser;
      const { newPassword } = req.body;
      const pass = newPassword || 'Diesel2026!';
      const { hash, salt } = Database.hashPassword(pass);

      const updated = db.updateUser(targetId, { password_hash: hash, password_salt: salt });
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Utilisateur introuvable' });
      }

      db.logAdminAudit({
        admin_id: admin.id,
        admin_name: `${admin.first_name} ${admin.last_name}`,
        admin_email: admin.email,
        action: 'RESET_PASSWORD',
        target_user_id: updated.id,
        target_user_email: updated.email,
        details: `Réinitialisation de mot de passe`,
        result: 'SUCCESS'
      });

      res.json({
        success: true,
        message: `Mot de passe réinitialisé à "${pass}"`
      });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur reset password' });
    }
  });

  // 16. MATCHES ANALYTICS
  app.get('/api/admin/analytics/matches', authMiddleware, adminMiddleware, (req, res) => {
    try {
      const period = (req.query.period as string) || '7d';
      const data = db.getMatchAnalytics(period);
      res.json({ success: true, data });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur analytics matchs' });
    }
  });

  // 17. ANALYSES ANALYTICS
  app.get('/api/admin/analytics/analyses', authMiddleware, adminMiddleware, (req, res) => {
    try {
      const period = (req.query.period as string) || '7d';
      const data = db.getAnalysesAnalytics(period);
      res.json({ success: true, data });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur analytics analyses' });
    }
  });

  // 18. PREMIUM & MONETIZATION ANALYTICS
  app.get('/api/admin/analytics/premium', authMiddleware, adminMiddleware, (req, res) => {
    try {
      const data = db.getPremiumAnalytics();
      res.json({ success: true, data });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur analytics premium' });
    }
  });

  // 19. BROADCAST NOTIFICATIONS (Send to all / premium / free / user)
  app.post('/api/admin/notifications/send', authMiddleware, adminMiddleware, (req, res) => {
    try {
      const admin = (req as any).user as DBUser;
      const { title, message, target, targetUserId, targetUserName } = req.body;

      if (!title || !message) {
        return res.status(400).json({ success: false, message: 'Titre et message requis' });
      }

      const notif = db.createBroadcastNotification({
        admin_id: admin.id,
        admin_name: `${admin.first_name} ${admin.last_name}`,
        title: title.trim(),
        message: message.trim(),
        target: target || 'ALL',
        target_user_id: targetUserId,
        target_user_name: targetUserName
      });

      res.json({
        success: true,
        message: `Notification envoyée avec succès à ${notif.sent_count} destinataire(s)`,
        notification: notif
      });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur envoi notification' });
    }
  });

  // 20. GET BROADCAST NOTIFICATIONS HISTORY
  app.get('/api/admin/notifications', authMiddleware, adminMiddleware, (req, res) => {
    try {
      const notifications = db.getBroadcastNotifications();
      res.json({ success: true, notifications });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur historique notifications' });
    }
  });

  // 21. GET ADMIN AUDIT LOGS
  app.get('/api/admin/audit-logs', authMiddleware, adminMiddleware, (req, res) => {
    try {
      const logs = db.getAdminAuditLogs(100);
      res.json({ success: true, logs });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur journal audit' });
    }
  });

  // 22. API CONFIGURATION & HEALTH STATUS
  app.get('/api/admin/api-health', authMiddleware, adminMiddleware, async (req, res) => {
    try {
      const footballKey = process.env.FOOTBALL_DATA_API_KEY || '';
      const apiFootballKey = process.env.API_FOOTBALL_KEY || '';
      const geminiKey = process.env.GEMINI_API_KEY || '';

      const maskKey = (k: string) => {
        if (!k) return 'NON CONFIGURÉE';
        if (k.length < 8) return '****';
        return `${k.substring(0, 4)}...${k.substring(k.length - 4)}`;
      };

      const syncStatus = footballService.getSyncStatus();
      const diagnostic = await footballService.probeApiHealth();

      res.json({
        success: true,
        apis: {
          footballDataOrg: {
            configured: footballKey.length > 5,
            maskedKey: maskKey(footballKey),
            status: footballKey.length > 5 ? 'ACTIF (Source Principale)' : 'MANQUANT'
          },
          apiFootball: {
            configured: apiFootballKey.length > 5,
            maskedKey: maskKey(apiFootballKey),
            status: apiFootballKey.length > 5 ? 'ACTIF (Source Secondaire)' : 'NON DÉTECTÉ'
          },
          geminiAI: {
            configured: geminiKey.length > 5,
            maskedKey: maskKey(geminiKey),
            status: geminiKey.length > 5 ? 'ACTIF (Moteur Prédictif IA)' : 'NON DÉTECTÉ'
          }
        },
        syncStatus,
        diagnostic
      });
    } catch (e: any) {
      res.status(500).json({ success: false, message: 'Erreur santé API' });
    }
  });

  // Vite middleware for development vs static build for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    const footballDataKey = (process.env.FOOTBALL_DATA_API_KEY || '').trim();
    const apiFootballKey = (process.env.API_FOOTBALL_KEY || '').trim();
    const geminiKey = (process.env.GEMINI_API_KEY || '').trim();

    const isFdConfigured = footballDataKey.length > 5 && !footballDataKey.includes('MY_') && !footballDataKey.includes('PLACEHOLDER');
    const isAfConfigured = apiFootballKey.length > 5 && !apiFootballKey.includes('MY_') && !apiFootballKey.includes('PLACEHOLDER');
    const isGeminiConfigured = geminiKey.length > 5 && !geminiKey.includes('MY_') && !geminiKey.includes('PLACEHOLDER');

    console.log('===================================================');
    console.log('⚽ DIESEL ✖ — INITIALISATION DES API FOOTBALL & IA');
    console.log('===================================================');
    console.log(`FOOTBALL_DATA_API_KEY : ${isFdConfigured ? 'CONFIGURÉE' : 'NON CONFIGURÉE'}`);
    console.log(`API_FOOTBALL_KEY     : ${isAfConfigured ? 'CONFIGURÉE' : 'NON CONFIGURÉE'}`);
    console.log(`GEMINI_API_KEY       : ${isGeminiConfigured ? 'CONFIGURÉE' : 'NON CONFIGURÉE'}`);
    console.log('===================================================');
    console.log(`DIESEL ✖ Full-Stack Football Engine running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
