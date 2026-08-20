import { FootballMatch, League, LeagueStandingItem, RealtimeMatchNotification, LiveSyncStatus } from '../types/football';

/**
 * Official Competitions Mapping for Football-Data.org API v4 & DIESEL ✖ Platform
 */
export const OFFICIAL_COMPETITIONS = {
  SERIE_A: { code: 'SA', id: 2019, name: 'Serie A', country: 'Italie', flag: '🇮🇹' },
  LALIGA: { code: 'PD', id: 2014, name: 'LaLiga', country: 'Espagne', flag: '🇪🇸' },
  LIGUE_1: { code: 'FL1', id: 2015, name: 'Ligue 1', country: 'France', flag: '🇫🇷' },
  PREMIER_LEAGUE: { code: 'PL', id: 2021, name: 'Premier League', country: 'Angleterre', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  CHAMPIONS_LEAGUE: { code: 'CL', id: 2001, name: 'UEFA Champions League', country: 'Europe', flag: '🇪🇺' }
} as const;

export interface FetchMatchesParams {
  competition?: string; // 'SA' | 'PD' | 'FL1' | 'PL' | 'CL' | 'ALL'
  date?: string; // 'YYYY-MM-DD'
  filter?: 'ALL' | 'LIVE' | 'TODAY' | 'TOMORROW' | 'FINISHED' | 'FAVORITES';
  search?: string;
  favoriteIds?: string[];
}

export class FootballApiService {
  private static instance: FootballApiService;
  private sseEventSource: EventSource | null = null;

  public static getInstance(): FootballApiService {
    if (!FootballApiService.instance) {
      FootballApiService.instance = new FootballApiService();
    }
    return FootballApiService.instance;
  }

  /**
   * 1. Get real matches from backend API (which securely queries Football-Data.org or verified official feed)
   */
  public async getMatches(params: FetchMatchesParams = {}): Promise<FootballMatch[]> {
    try {
      const query = new URLSearchParams();
      if (params.competition && params.competition !== 'ALL') query.set('competition', params.competition);
      if (params.filter && params.filter !== 'ALL') query.set('filter', params.filter);
      if (params.date) query.set('date', params.date);
      if (params.search) query.set('search', params.search);

      const res = await fetch(`/api/football/matches?${query.toString()}`);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }

      const data = await res.json();
      if (data && data.success && Array.isArray(data.matches)) {
        return data.matches;
      }
      return [];
    } catch (err) {
      console.warn('FootballApiService.getMatches warning:', err);
      return [];
    }
  }

  /**
   * 2. Get Today Matches for all configured official leagues
   */
  public async getTodayMatches(competition?: string): Promise<FootballMatch[]> {
    return this.getMatches({
      filter: 'TODAY',
      competition
    });
  }

  /**
   * 3. Get Tomorrow Matches
   */
  public async getTomorrowMatches(competition?: string): Promise<FootballMatch[]> {
    return this.getMatches({
      filter: 'TOMORROW',
      competition
    });
  }

  /**
   * 4. Get Matches for a specific date (YYYY-MM-DD)
   */
  public async getMatchesByDate(dateStr: string, competition?: string): Promise<FootballMatch[]> {
    return this.getMatches({
      date: dateStr,
      competition
    });
  }

  /**
   * 5. Get Live in-play Matches only
   */
  public async getLiveMatches(): Promise<FootballMatch[]> {
    return this.getMatches({
      filter: 'LIVE'
    });
  }

  /**
   * 6. Get Single Match detail by ID
   */
  public async getMatchById(matchId: string): Promise<FootballMatch | null> {
    try {
      const res = await fetch(`/api/football/matches/${encodeURIComponent(matchId)}`);
      if (!res.ok) return null;
      const data = await res.json();
      return data.success && data.match ? data.match : null;
    } catch (err) {
      console.warn(`FootballApiService.getMatchById (${matchId}) error:`, err);
      return null;
    }
  }

  /**
   * 7. Get Official Standings for League
   */
  public async getStandings(competitionCodeOrId: string): Promise<LeagueStandingItem[]> {
    try {
      const res = await fetch(`/api/football/standings/${encodeURIComponent(competitionCodeOrId)}`);
      if (!res.ok) return [];
      const data = await res.json();
      return data.success && Array.isArray(data.standings) ? data.standings : [];
    } catch (err) {
      console.warn(`FootballApiService.getStandings (${competitionCodeOrId}) error:`, err);
      return [];
    }
  }

  /**
   * 8. Get Real-time Match Notifications (Goals, Kickoffs, Cards)
   */
  public async getNotifications(): Promise<RealtimeMatchNotification[]> {
    try {
      const res = await fetch('/api/football/notifications');
      if (!res.ok) return [];
      const data = await res.json();
      return data.success && Array.isArray(data.notifications) ? data.notifications : [];
    } catch (err) {
      return [];
    }
  }

  /**
   * 9. Get Live Sync Status
   */
  public async getSyncStatus(): Promise<LiveSyncStatus | null> {
    try {
      const res = await fetch('/api/football/sync-status');
      if (!res.ok) return null;
      const data = await res.json();
      return data.success && data.status ? data.status : null;
    } catch (err) {
      return null;
    }
  }

  /**
   * 10. Force Immediate Manual Sync
   */
  public async forceSync(): Promise<boolean> {
    try {
      const res = await fetch('/api/football/sync-now', { method: 'POST' });
      return res.ok;
    } catch (err) {
      return false;
    }
  }

  /**
   * 11. Subscribe to Live SSE Stream for Instant Real-Time Updates
   */
  public subscribeLiveStream(
    onInitial: (payload: any) => void,
    onTick: (payload: any) => void,
    onNotification: (notif: RealtimeMatchNotification) => void
  ): () => void {
    try {
      if (this.sseEventSource) {
        this.sseEventSource.close();
      }

      this.sseEventSource = new EventSource('/api/football/live-stream');

      this.sseEventSource.addEventListener('initial', (e: MessageEvent) => {
        try {
          const data = JSON.parse(e.data);
          onInitial(data);
        } catch (err) {
          console.warn('SSE initial parse error', err);
        }
      });

      this.sseEventSource.addEventListener('tick', (e: MessageEvent) => {
        try {
          const data = JSON.parse(e.data);
          onTick(data);
        } catch (err) {
          console.warn('SSE tick parse error', err);
        }
      });

      this.sseEventSource.addEventListener('notification', (e: MessageEvent) => {
        try {
          const data = JSON.parse(e.data);
          onNotification(data);
        } catch (err) {
          console.warn('SSE notification parse error', err);
        }
      });

      this.sseEventSource.onerror = (err) => {
        console.warn('SSE stream notice (fallback active):', err);
      };

      return () => {
        if (this.sseEventSource) {
          this.sseEventSource.close();
          this.sseEventSource = null;
        }
      };
    } catch (e) {
      console.warn('SSE connection failed', e);
      return () => {};
    }
  }
}

export const footballApiService = FootballApiService.getInstance();
