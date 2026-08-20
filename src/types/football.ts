export type MatchStatus = 'SCHEDULED' | 'LIVE' | 'HALF_TIME' | 'FINISHED' | 'POSTPONED' | 'CANCELLED' | 'SUSPENDED' | 'INTERRUPTED';
export type MatchResult = 'WIN' | 'DRAW' | 'LOSS';
export type TimeFilter = 'ALL' | 'LIVE' | 'UPCOMING' | 'TODAY' | 'TOMORROW' | 'FINISHED' | 'FAVORITES';
export type FootballProviderSource = 'FOOTBALL_DATA_ORG' | 'API_FOOTBALL' | 'NONE';

export interface RealtimeMatchNotification {
  id: string;
  matchId: string;
  type: 'MATCH_START' | 'GOAL' | 'HALF_TIME' | 'SECOND_HALF' | 'MATCH_END' | 'RED_CARD' | 'PENALTY' | 'STATUS_CHANGE';
  title: string;
  message: string;
  timestamp: number;
  homeTeamName: string;
  awayTeamName: string;
  currentScore?: string;
  minute?: number;
  leagueName: string;
}

export interface LiveSyncStatus {
  isConnected: boolean;
  lastSyncTimestamp: number;
  liveMatchesCount: number;
  todayMatchesCount: number;
  syncIntervalMs: number;
  source: FootballProviderSource;
  activeProviderName?: string;
  errorMessage?: string;
}

export interface League {
  id: string;
  name: string;
  shortName?: string;
  country: string;
  countryFlag: string;
  season: string;
  logoColor?: string;
  officialCode?: string; // SA, PD, FL1, PL, etc.
  isMajor?: boolean;
  activeMatchesCount?: number;
  liveMatchesCount?: number;
  isFavorite?: boolean;
  order?: number;
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  code: string;
  logoColor: string;
  textColor?: string;
  stadiumName: string;
  coach: string;
  country?: string;
  isFavorite?: boolean;
}

export interface PlayerStats {
  id: string;
  name: string;
  number: number;
  position: string;
  goals: number;
  assists: number;
  matches: number;
  minutesPlayed: number;
  rating: number;
  isKeyPlayer: boolean;
}

export interface PlayerAbsence {
  playerId: string;
  playerName: string;
  teamId: string;
  reason: string; // 'Blessure Ischio-jambiers', 'Suspension Carton Rouge', etc.
  expectedReturn: string;
  importance: 'CRITIQUE' | 'MAJEURE' | 'SECONDAIRE';
  tacticalImpactDescription: string;
}

export interface Stats30 {
  sampleSize: number; // 30
  wins: number;
  draws: number;
  losses: number;
  winRatePercent: number;
  drawRatePercent: number;
  lossRatePercent: number;
  goalsScored: number;
  goalsConceded: number;
  avgGoalsScored: number;
  avgGoalsConceded: number;
  over05Percent: number;
  over15Percent: number;
  over25Percent: number;
  over35Percent: number;
  bttsPercent: number;
  cleanSheetPercent: number;
  failedToScorePercent: number;
  firstGoalScoredPercent: number;
  firstGoalConcededPercent: number;
  homeOrAwayWinRate: number;
}

export interface FormMatch {
  date: string;
  opponentName: string;
  opponentCode: string;
  homeScore: number;
  awayScore: number;
  isHome: boolean;
  result: MatchResult;
  competition: string;
}

export interface TeamForm {
  last5: FormMatch[];
  last10: FormMatch[];
  last15: FormMatch[];
  last30: FormMatch[];
}

export interface H2HClash {
  date: string;
  competition: string;
  homeTeamId: string;
  awayTeamId: string;
  homeScore: number;
  awayScore: number;
  htScore: string;
}

export interface H2HSummary {
  totalMatches: number;
  teamAWins: number;
  draws: number;
  teamBWins: number;
  teamAGoals: number;
  teamBGoals: number;
  over25Percent: number;
  bttsPercent: number;
  cleanSheetAPercent: number;
  cleanSheetBPercent: number;
  recentClashes: H2HClash[];
}

export interface HalfTimeStats {
  avgGoalsFirstHalf: number;
  over05HtPercent: number;
  over15HtPercent: number;
  score00Percent: number;
  score10Percent: number;
  score01Percent: number;
  score11Percent: number;
  score20Percent: number;
  score02Percent: number;
  mostProbableScore: string;
  htConfidenceScore: number; // 0-100
}

export interface FrequentScoreItem {
  score: string; // "1-1", "1-0", etc.
  count: number;
  sampleSize: number;
  percentage: number;
}

export interface FrequentScoresAnalysis {
  overallTopScores: FrequentScoreItem[];
  homeOnlyScores: FrequentScoreItem[];
  awayOnlyScores: FrequentScoreItem[];
  h2hTopScores: FrequentScoreItem[];
  halfTimeTopScores: FrequentScoreItem[];
}

export interface OddsItem {
  market: string;
  selection: string;
  currentOdds: number;
  previousOdds: number;
  variationPercent: number;
  bookmaker: string;
}

export interface ValueBetItem {
  id: string;
  market: string;
  selection: string;
  currentOdds: number;
  dataEstimatedProbabilityPercent: number;
  impliedProbabilityPercent: number;
  edgeValuePercent: number; // (P_est * Odds) - 1
  quality: 'EXCELLENT' | 'BON' | 'MOYEN';
  explanation: string;
}

export interface LiveEvent {
  minute: number;
  type: 'GOAL' | 'YELLOW_CARD' | 'RED_CARD' | 'SUBSTITUTION' | 'VAR_DECISION';
  teamId: string;
  teamName: string;
  playerPrimary: string;
  playerSecondary?: string;
  description: string;
}

export interface LiveMatchState {
  minute: number;
  period: string; // '1ère MT', '2ème MT', 'Mi-temps', 'Terminé'
  homeScore: number;
  awayScore: number;
  possessionHome: number;
  possessionAway: number;
  shotsHome: number;
  shotsAway: number;
  shotsOnTargetHome: number;
  shotsOnTargetAway: number;
  cornersHome: number;
  cornersAway: number;
  foulsHome: number;
  foulsAway: number;
  xGHome: number;
  xGAway: number;
  dangerousAttacksHome: number;
  dangerousAttacksAway: number;
  momentumListHome: number[];
  events: LiveEvent[];
}

export interface MatchSynthesis {
  mainPredictionTitle: string;
  mainPredictionMarket: string;
  mainPredictionOdds: number;
  overallConfidenceScore: number; // 0-100
  secondaryPrediction: string;
  secondaryPredictionOdds: number;
  probableHalfTimeScore: string;
  probableFullTimeScore: string;
  formScoreA: number; // 0-100
  formScoreB: number;
  attackScoreA: number;
  attackScoreB: number;
  defenseScoreA: number;
  defenseScoreB: number;
  halfTimeIndex: number;
  aiAnalyticalSummary: string;
}

export interface AiMatchAnalysisResult {
  tacticalSummary: string;
  keyFactors: string[];
  mainPredictionTitle: string;
  mainPredictionMarket: string;
  mainPredictionOdds: number;
  confidenceScore: number;
  probableHalfTimeScore: string;
  probableFullTimeScore: string;
  halfTimeAnalysis: string;
  valueBetInsight: string;
  playersAndAbsencesImpact: string;
  dataQualityStatus: 'VALIDATED_REAL_DATA' | 'INSUFFICIENT_DATA';
  generatedAt: string;
  model: string;
}

export interface FootballMatch {
  id: string;
  provider?: FootballProviderSource;
  providerMatchId?: string;
  competitionId?: string;
  competitionName?: string;
  date?: string; // YYYY-MM-DD
  score?: string; // Current or final score
  lastUpdated?: string; // ISO timestamp
  league: League;
  homeTeam: Team;
  awayTeam: Team;
  matchDateTime: string;
  kickoffTime?: string; // '18:30', '21:00', etc.
  dateCategory?: 'TODAY' | 'TOMORROW' | 'YESTERDAY' | 'FUTURE';
  finalScore?: string; // '2 - 1' when finished
  timestamp: number;
  status: MatchStatus;
  isFeatured: boolean;
  isUserFavorite?: boolean;
  stats30Home: Stats30;
  stats30Away: Stats30;
  formHome: TeamForm;
  formAway: TeamForm;
  h2h: H2HSummary;
  halfTimeStats: HalfTimeStats;
  frequentScores: FrequentScoresAnalysis;
  homePlayers: PlayerStats[];
  awayPlayers: PlayerStats[];
  homeAbsences: PlayerAbsence[];
  awayAbsences: PlayerAbsence[];
  odds: OddsItem[];
  valueBets: ValueBetItem[];
  synthesis: MatchSynthesis;
  liveState?: LiveMatchState;
}

export interface LeagueStandingItem {
  position: number;
  team: Team;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  formLetters: ('V' | 'N' | 'D')[];
  zone?: 'UCL' | 'UEL' | 'UECL' | 'RELEGATION';
}

export interface PredictionHistoryItem {
  id: string;
  date: string;
  matchTitle: string;
  leagueName: string;
  tip: string;
  odds: number;
  finalScore: string;
  isWon: boolean;
  profitUnits: number;
}

export interface UserProposedMatchRequest {
  id: string;
  userId?: string;
  userEmail?: string;
  userName?: string;
  matchId: string;
  homeTeamName: string;
  awayTeamName: string;
  competitionName: string;
  competitionCode?: string;
  matchDate: string;
  matchDateTime?: string;
  matchStatus: MatchStatus;
  requestedAt: string;
  planType: 'FREE' | 'PREMIUM';
  analysisResult?: {
    mainPredictionTitle?: string;
    confidenceScore?: number;
    probableFullTimeScore?: string;
    probableHalfTimeScore?: string;
    valueBetTitle?: string;
  };
}

export interface AnalysisAccessSettings {
  allowFreeBasicAnalysis: boolean;
  freeAnalysisDailyLimit: number;
  requirePremiumForCompleteAnalysis: boolean;
  allowLiveAnalysis: boolean;
  allowPastMatchesAnalysis: boolean;
}

export interface SubscriptionPlan {
  id: string;
  durationDays: number;
  durationTitle: string;
  prices: Record<string, number>;
  tag: string;
  isPopular: boolean;
  discountPercent: number;
}

