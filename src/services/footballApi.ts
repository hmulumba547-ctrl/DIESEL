import { FootballMatch, League, LeagueStandingItem, MatchStatus, AiMatchAnalysisResult } from '../types/football';
import { LEAGUES, STANDINGS } from '../data/mockData';

export interface ProviderInfoResponse {
  name: string;
  documentation: string;
  coveredCompetitions: { name: string; country: string; code: string; id: number }[];
  liveData: boolean;
  updateFrequency: string;
  rateLimits: string;
  cost: string;
  competitionIds: Record<string, string>;
}

export interface ApiHealthDiagnostic {
  isConfigured: boolean;
  isValid: boolean;
  provider: 'FOOTBALL_DATA_ORG' | 'API_FOOTBALL' | 'NONE';
  providerName: string;
  statusCode?: number;
  latencyMs?: number;
  message: string;
  testedEndpoint?: string;
  timestamp: number;
  rateLimit?: {
    remaining?: number | string;
    limit?: number | string;
    resetInSeconds?: number;
  };
}

/**
 * Validateur de données robuste pour FootballMatch
 * Vérifie systématiquement et rigoureusement la présence et la validité des 4 champs obligatoires :
 * 1. `id` : identifiant non-vide unique (string ou number convertible)
 * 2. `homeTeam` : objet équipe receveuse valide avec nom (`name` ou `shortName`)
 * 3. `awayTeam` : objet équipe visiteuse valide avec nom (`name` ou `shortName`)
 * 4. `status` : statut de match valide et non-vide (ex: SCHEDULED, LIVE, HALF_TIME, FINISHED, etc.)
 */
export function isValidFootballMatch(data: any): data is FootballMatch {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return false;
  }

  // 1. Validation obligatoire de `id`
  const hasValidId = 
    (typeof data.id === 'string' && data.id.trim().length > 0) ||
    (typeof data.id === 'number' && !isNaN(data.id) && data.id > 0);
  if (!hasValidId) {
    return false;
  }

  // 2. Validation obligatoire de `homeTeam`
  if (!data.homeTeam || typeof data.homeTeam !== 'object' || Array.isArray(data.homeTeam)) {
    return false;
  }
  const homeName = data.homeTeam.name || data.homeTeam.shortName;
  if (!homeName || typeof homeName !== 'string' || homeName.trim().length === 0) {
    return false;
  }

  // 3. Validation obligatoire de `awayTeam`
  if (!data.awayTeam || typeof data.awayTeam !== 'object' || Array.isArray(data.awayTeam)) {
    return false;
  }
  const awayName = data.awayTeam.name || data.awayTeam.shortName;
  if (!awayName || typeof awayName !== 'string' || awayName.trim().length === 0) {
    return false;
  }

  // 4. Validation obligatoire de `status`
  if (
    !data.status ||
    typeof data.status !== 'string' ||
    data.status.trim().length === 0
  ) {
    return false;
  }

  return true;
}

/**
 * Valide et filtre rigoureusement une collection de matchs
 * Élimine toute structure corrompue ou incomplète avant mise à jour de l'état
 */
export function validateFootballMatches(dataList: any): FootballMatch[] {
  if (!dataList || !Array.isArray(dataList)) {
    return [];
  }

  return dataList.filter((item): item is FootballMatch => {
    const valid = isValidFootballMatch(item);
    if (!valid) {
      console.warn('[FootballApi Validator] Match rejeté : champs obligatoires manquants ou invalides (id, homeTeam, awayTeam, status):', {
        id: item?.id,
        hasHomeTeam: !!item?.homeTeam,
        homeTeamName: item?.homeTeam?.name,
        hasAwayTeam: !!item?.awayTeam,
        awayTeamName: item?.awayTeam?.name,
        status: item?.status
      });
    }
    return valid;
  });
}

class FootballApiClient {
  private cache: {
    competitions?: { data: (League & { activeMatchesCount: number; liveMatchesCount: number })[]; timestamp: number };
    matches: Record<string, { data: FootballMatch[]; timestamp: number }>;
    matchDetail: Record<string, { data: FootballMatch; timestamp: number }>;
    standings: Record<string, { data: LeagueStandingItem[]; timestamp: number }>;
  } = {
    matches: {},
    matchDetail: {},
    standings: {}
  };

  private CACHE_TTL_MS = 15000; // 15s cache

  /**
   * Valide un match unitaire ou retourne null si invalide
   */
  public validateMatch(match: any): FootballMatch | null {
    return isValidFootballMatch(match) ? match : null;
  }

  /**
   * Valide et filtre une collection de matchs
   */
  public validateMatches(matches: any[]): FootballMatch[] {
    return validateFootballMatches(matches);
  }

  // 1. Fetch active competitions (Serie A, LaLiga, Ligue 1, Premier League, etc.)
  async getCompetitions(): Promise<(League & { activeMatchesCount: number; liveMatchesCount: number })[]> {
    const now = Date.now();
    if (this.cache.competitions && now - this.cache.competitions.timestamp < this.CACHE_TTL_MS) {
      return this.cache.competitions.data;
    }

    try {
      const res = await fetch('/api/football/competitions');
      if (res.ok) {
        const json = await res.json();
        if (json.success && Array.isArray(json.competitions)) {
          this.cache.competitions = { data: json.competitions, timestamp: now };
          return json.competitions;
        }
      }
    } catch (e) {
      console.warn('Backend API football/competitions unreachable, fetching fallback data');
    }

    const local = Object.values(LEAGUES).map(l => ({
      ...l,
      activeMatchesCount: 0,
      liveMatchesCount: 0
    }));
    return local;
  }

  // 2. Fetch matches with real date & real competition validation
  async getMatches(params: {
    competition?: string;
    filter?: string;
    date?: string;
    search?: string;
    favoriteIds?: string[];
  }): Promise<FootballMatch[]> {
    const cacheKey = `${params.competition || 'ALL'}_${params.filter || 'ALL'}_${params.date || ''}_${params.search || ''}`;
    const now = Date.now();

    try {
      const query = new URLSearchParams();
      if (params.competition && params.competition !== 'ALL') query.set('competition', params.competition);
      if (params.filter && params.filter !== 'ALL') query.set('filter', params.filter);
      if (params.date) query.set('date', params.date);
      if (params.search) query.set('search', params.search);

      const res = await fetch(`/api/football/matches?${query.toString()}`);
      if (res.ok) {
        const json = await res.json();
        if (json.success && Array.isArray(json.matches)) {
          // Validation stricte des données avant mise en cache et propagation à l'état
          const validatedMatches = this.validateMatches(json.matches);
          this.cache.matches[cacheKey] = { data: validatedMatches, timestamp: now };
          return validatedMatches;
        }
      }
    } catch (e) {
      console.warn('Backend API football/matches unreachable');
    }

    return [];
  }

  // 3. Fetch match detail by ID
  async getMatchById(id: string): Promise<FootballMatch | null> {
    try {
      const res = await fetch(`/api/football/matches/${id}`);
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.match) {
          // Validation stricte du match
          const validatedMatch = this.validateMatch(json.match);
          if (validatedMatch) {
            return validatedMatch;
          }
          console.warn(`[FootballApi Validator] Match ${id} rejeté lors du chargement individuel`);
        }
      }
    } catch (e) {
      console.warn(`Backend API football/matches/${id} unreachable`);
    }

    return null;
  }

  // 3b. Fetch Gemini AI Tactical Analysis for a real match
  async getMatchAiAnalysis(id: string): Promise<AiMatchAnalysisResult | null> {
    try {
      const res = await fetch(`/api/football/matches/${id}/ai-analysis`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.analysis) {
          return json.analysis as AiMatchAnalysisResult;
        }
      }
    } catch (e) {
      console.warn(`Backend Gemini AI analysis for ${id} unreachable`);
    }
    return null;
  }

  // 4. Fetch standings for competition
  async getStandings(competitionId: string): Promise<LeagueStandingItem[]> {
    const key = competitionId.toLowerCase();
    try {
      const res = await fetch(`/api/football/standings/${key}`);
      if (res.ok) {
        const json = await res.json();
        if (json.success && Array.isArray(json.standings)) {
          return json.standings;
        }
      }
    } catch (e) {
      console.warn(`Backend API football/standings/${key} unreachable, using fallback standings`);
    }

    return STANDINGS[key] || [];
  }

  // 5. Fetch Provider Info
  async getProviderInfo(): Promise<ProviderInfoResponse | null> {
    try {
      const res = await fetch('/api/football/provider-info');
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.provider) {
          return json.provider;
        }
      }
    } catch (e) {
      console.warn('Backend API football/provider-info unreachable');
    }
    return null;
  }

  // 6. Search teams for autocomplete
  async searchTeams(query: string, competition?: string) {
    try {
      const q = encodeURIComponent(query || '');
      const compParam = competition && competition !== 'ALL' ? `&competition=${encodeURIComponent(competition)}` : '';
      const res = await fetch(`/api/football/teams/search?q=${q}${compParam}`);
      if (res.ok) {
        const json = await res.json();
        if (json.success && Array.isArray(json.teams)) {
          return json.teams;
        }
      }
    } catch (e) {
      console.warn('Backend API football/teams/search unreachable');
    }
    return [];
  }

  // 7. Verify and find a real match proposed by user
  async verifyAndFindMatch(params: {
    homeTeamName: string;
    awayTeamName: string;
    competition?: string;
    date?: string;
  }): Promise<{
    success: boolean;
    found: boolean;
    match?: FootballMatch;
    availableMatches?: FootballMatch[];
    message?: string;
    errorType?: string;
  }> {
    try {
      const res = await fetch('/api/football/matches/verify-and-find', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params)
      });
      if (res.ok) {
        const json = await res.json();
        if (json.match) {
          json.match = this.validateMatch(json.match);
        }
        if (Array.isArray(json.availableMatches)) {
          json.availableMatches = this.validateMatches(json.availableMatches);
        }
        return json;
      }
    } catch (e) {
      console.warn('Backend API football/matches/verify-and-find unreachable');
    }
    return {
      success: false,
      found: false,
      message: "Cette rencontre n'a pas été trouvée dans les données disponibles."
    };
  }

  // 8. Record user analysis request
  async recordAnalysisRequest(reqData: any) {
    try {
      const res = await fetch('/api/football/analysis-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reqData)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn('Backend API football/analysis-requests error');
    }
    return null;
  }

  // 9. Get user analysis requests
  async getUserAnalysisRequests(userId?: string) {
    try {
      const uParam = userId ? `?userId=${encodeURIComponent(userId)}` : '';
      const res = await fetch(`/api/football/analysis-requests${uParam}`);
      if (res.ok) {
        const json = await res.json();
        if (json.success && Array.isArray(json.requests)) {
          return json.requests;
        }
      }
    } catch (e) {
      console.warn('Backend API football/analysis-requests error');
    }
    return [];
  }

  // 10. Admin: Get analysis requests stats & settings
  async getAdminAnalysisStats() {
    try {
      const res = await fetch('/api/admin/analysis-requests/stats');
      if (res.ok) {
        const json = await res.json();
        if (json.success) return json.stats;
      }
    } catch (e) {
      console.warn('Error fetching analysis request stats');
    }
    return null;
  }

  async getAdminAnalysisSettings() {
    try {
      const res = await fetch('/api/admin/analysis-requests/settings');
      if (res.ok) {
        const json = await res.json();
        if (json.success) return json.settings;
      }
    } catch (e) {
      console.warn('Error fetching analysis settings');
    }
    return {
      allowFreeBasicAnalysis: true,
      freeAnalysisDailyLimit: 3,
      requirePremiumForCompleteAnalysis: false,
      allowLiveAnalysis: true,
      allowPastMatchesAnalysis: true
    };
  }

  async updateAdminAnalysisSettings(settings: any) {
    try {
      const res = await fetch('/api/admin/analysis-requests/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {
      console.warn('Error updating analysis settings');
    }
    return null;
  }

  /**
   * Diagnostic utilitaire léger : teste la validité de la clé et la connectivité au service
   * sans charger la totalité des matchs.
   */
  async checkApiHealthDiagnostic(): Promise<ApiHealthDiagnostic> {
    try {
      const res = await fetch('/api/football/diagnostic');
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.diagnostic) {
          return json.diagnostic;
        }
      }
    } catch (e: any) {
      console.warn('[FootballApi Diagnostic] Échec du diagnostic de connectivité:', e);
    }

    return {
      isConfigured: false,
      isValid: false,
      provider: 'NONE',
      providerName: 'Inaccessible',
      message: 'Impossible d\'effectuer le diagnostic (serveur ou réseau injoignable)',
      timestamp: Date.now()
    };
  }
}

export const footballApiClient = new FootballApiClient();

/**
 * Fonction utilitaire standalone exportée pour diagnostiquer la santé de l'API Football
 */
export async function checkApiHealthDiagnostic(): Promise<ApiHealthDiagnostic> {
  return footballApiClient.checkApiHealthDiagnostic();
}
