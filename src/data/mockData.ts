import { FootballMatch, League, Team, LeagueStandingItem, PredictionHistoryItem, SubscriptionPlan } from '../types/football';

export const LEAGUES: Record<string, League> = {
  seriea: {
    id: 'seriea',
    name: 'Serie A Enilive',
    shortName: 'Serie A',
    country: 'Italie',
    countryFlag: '🇮🇹',
    season: '2025/2026',
    officialCode: 'SA',
    logoColor: '#008FD7',
    isMajor: true,
    order: 1
  },
  liga: {
    id: 'liga',
    name: 'LaLiga EA Sports',
    shortName: 'LaLiga',
    country: 'Espagne',
    countryFlag: '🇪🇸',
    season: '2025/2026',
    officialCode: 'PD',
    logoColor: '#EA580C',
    isMajor: true,
    order: 2
  },
  l1: {
    id: 'l1',
    name: "Ligue 1 McDonald's",
    shortName: 'Ligue 1',
    country: 'France',
    countryFlag: '🇫🇷',
    season: '2025/2026',
    officialCode: 'FL1',
    logoColor: '#16A34A',
    isMajor: true,
    order: 3
  },
  pl: {
    id: 'pl',
    name: 'Premier League',
    shortName: 'Premier League',
    country: 'Angleterre',
    countryFlag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    season: '2025/2026',
    officialCode: 'PL',
    logoColor: '#38003C',
    isMajor: true,
    order: 4
  },
  ucl: {
    id: 'ucl',
    name: 'UEFA Champions League',
    shortName: 'Champions League',
    country: 'Europe',
    countryFlag: '🇪🇺',
    season: '2025/2026',
    officialCode: 'CL',
    logoColor: '#001489',
    isMajor: false,
    order: 5
  },
  bundesliga: {
    id: 'bundesliga',
    name: 'Bundesliga',
    shortName: 'Bundesliga',
    country: 'Allemagne',
    countryFlag: '🇩🇪',
    season: '2025/2026',
    officialCode: 'BL1',
    logoColor: '#D20515',
    isMajor: false,
    order: 6
  }
};

export const TEAMS: Record<string, Team> = {
  // Serie A
  mil: { id: 'mil', name: 'AC Milan', shortName: 'Milan', code: 'MIL', logoColor: '#AC1B1B', textColor: '#FFFFFF', stadiumName: 'San Siro (Milan)', coach: 'Paulo Fonseca', country: 'Italie' },
  int: { id: 'int', name: 'Inter Milan', shortName: 'Inter', code: 'INT', logoColor: '#010E80', textColor: '#FFFFFF', stadiumName: 'San Siro (Milan)', coach: 'Simone Inzaghi', country: 'Italie' },
  juv: { id: 'juv', name: 'Juventus Turin', shortName: 'Juventus', code: 'JUV', logoColor: '#FFFFFF', textColor: '#000000', stadiumName: 'Allianz Stadium (Turin)', coach: 'Thiago Motta', country: 'Italie' },
  nap: { id: 'nap', name: 'SSC Napoli', shortName: 'Napoli', code: 'NAP', logoColor: '#12A0D7', textColor: '#FFFFFF', stadiumName: 'Diego Armando Maradona (Naples)', coach: 'Antonio Conte', country: 'Italie' },
  rom: { id: 'rom', name: 'AS Roma', shortName: 'AS Roma', code: 'ROM', logoColor: '#8E1F2F', textColor: '#F1B22A', stadiumName: 'Stadio Olimpico (Rome)', coach: 'Claudio Ranieri', country: 'Italie' },
  laz: { id: 'laz', name: 'SS Lazio', shortName: 'Lazio', code: 'LAZ', logoColor: '#87D8F7', textColor: '#002B49', stadiumName: 'Stadio Olimpico (Rome)', coach: 'Marco Baroni', country: 'Italie' },
  ata: { id: 'ata', name: 'Atalanta Bergame', shortName: 'Atalanta', code: 'ATA', logoColor: '#1E71B8', textColor: '#FFFFFF', stadiumName: 'Gewiss Stadium (Bergame)', coach: 'Gian Piero Gasperini', country: 'Italie' },
  fio: { id: 'fio', name: 'Fiorentina', shortName: 'Fiorentina', code: 'FIO', logoColor: '#4F2683', textColor: '#FFFFFF', stadiumName: 'Stadio Artemio Franchi (Florence)', coach: 'Raffaele Palladino', country: 'Italie' },
  bol: { id: 'bol', name: 'Bologna FC', shortName: 'Bologna', code: 'BOL', logoColor: '#1A2B4C', textColor: '#A81C28', stadiumName: 'Renato Dall\'Ara (Bologne)', coach: 'Vincenzo Italiano', country: 'Italie' },
  tor: { id: 'tor', name: 'Torino FC', shortName: 'Torino', code: 'TOR', logoColor: '#8B1E41', textColor: '#FFFFFF', stadiumName: 'Stadio Olimpico Grande Torino', coach: 'Paolo Vanoli', country: 'Italie' },

  // LaLiga
  rma: { id: 'rma', name: 'Real Madrid', shortName: 'Real Madrid', code: 'RMA', logoColor: '#FFFFFF', textColor: '#1E293B', stadiumName: 'Santiago Bernabéu (Madrid)', coach: 'Carlo Ancelotti', country: 'Espagne' },
  bar: { id: 'bar', name: 'FC Barcelone', shortName: 'Barcelone', code: 'BAR', logoColor: '#A50044', textColor: '#EDBB00', stadiumName: 'Spotify Camp Nou (Barcelone)', coach: 'Hansi Flick', country: 'Espagne' },
  atm: { id: 'atm', name: 'Atlético de Madrid', shortName: 'Atlético', code: 'ATM', logoColor: '#CB3524', textColor: '#FFFFFF', stadiumName: 'Cívitas Metropolitano (Madrid)', coach: 'Diego Simeone', country: 'Espagne' },
  sev: { id: 'sev', name: 'Sevilla FC', shortName: 'Séville', code: 'SEV', logoColor: '#D4001F', textColor: '#FFFFFF', stadiumName: 'Ramón Sánchez-Pizjuán (Séville)', coach: 'García Pimienta', country: 'Espagne' },
  rso: { id: 'rso', name: 'Real Sociedad', shortName: 'R. Sociedad', code: 'RSO', logoColor: '#0067B1', textColor: '#FFFFFF', stadiumName: 'Reale Arena (Saint-Sébastien)', coach: 'Imanol Alguacil', country: 'Espagne' },
  ath: { id: 'ath', name: 'Athletic Club', shortName: 'Athletic', code: 'ATH', logoColor: '#EE2524', textColor: '#FFFFFF', stadiumName: 'San Mamés (Bilbao)', coach: 'Ernesto Valverde', country: 'Espagne' },
  vil: { id: 'vil', name: 'Villarreal CF', shortName: 'Villarreal', code: 'VIL', logoColor: '#FFE600', textColor: '#00529F', stadiumName: 'Estadio de la Cerámica', coach: 'Marcelino', country: 'Espagne' },
  val: { id: 'val', name: 'Valencia CF', shortName: 'Valence', code: 'VAL', logoColor: '#FF7300', textColor: '#000000', stadiumName: 'Mestalla (Valence)', coach: 'Rubén Baraja', country: 'Espagne' },

  // Ligue 1
  psg: { id: 'psg', name: 'Paris Saint-Germain', shortName: 'Paris SG', code: 'PSG', logoColor: '#004170', textColor: '#DA291C', stadiumName: 'Parc des Princes (Paris)', coach: 'Luis Enrique', country: 'France' },
  om: { id: 'om', name: 'Olympique de Marseille', shortName: 'Marseille', code: 'OM', logoColor: '#00A3E0', textColor: '#FFFFFF', stadiumName: 'Orange Vélodrome (Marseille)', coach: 'Roberto De Zerbi', country: 'France' },
  mon: { id: 'mon', name: 'AS Monaco', shortName: 'Monaco', code: 'ASM', logoColor: '#E60000', textColor: '#FFFFFF', stadiumName: 'Stade Louis II (Monaco)', coach: 'Adi Hütter', country: 'France' },
  ol: { id: 'ol', name: 'Olympique Lyonnais', shortName: 'Lyon', code: 'OL', logoColor: '#1D428A', textColor: '#DA291C', stadiumName: 'Groupama Stadium (Lyon)', coach: 'Pierre Sage', country: 'France' },
  los: { id: 'los', name: 'Lille OSC', shortName: 'Lille', code: 'LOSC', logoColor: '#DA291C', textColor: '#FFFFFF', stadiumName: 'Decathlon Arena (Lille)', coach: 'Bruno Génésio', country: 'France' },
  rcl: { id: 'rcl', name: 'RC Lens', shortName: 'Lens', code: 'RCL', logoColor: '#FFE600', textColor: '#C8102E', stadiumName: 'Bollaert-Delelis (Lens)', coach: 'Will Still', country: 'France' },
  ren: { id: 'ren', name: 'Stade Rennais FC', shortName: 'Rennes', code: 'SRFC', logoColor: '#C8102E', textColor: '#000000', stadiumName: 'Roazhon Park (Rennes)', coach: 'Jorge Sampaoli', country: 'France' },
  nic: { id: 'nic', name: 'OGC Nice', shortName: 'Nice', code: 'OGCN', logoColor: '#C8102E', textColor: '#000000', stadiumName: 'Allianz Riviera (Nice)', coach: 'Franck Haise', country: 'France' },

  // Premier League
  liv: { id: 'liv', name: 'Liverpool FC', shortName: 'Liverpool', code: 'LIV', logoColor: '#C8102E', textColor: '#F6EB61', stadiumName: 'Anfield (Liverpool)', coach: 'Arne Slot', country: 'Angleterre' },
  ars: { id: 'ars', name: 'Arsenal FC', shortName: 'Arsenal', code: 'ARS', logoColor: '#EF0107', textColor: '#FFFFFF', stadiumName: 'Emirates Stadium (Londres)', coach: 'Mikel Arteta', country: 'Angleterre' },
  mci: { id: 'mci', name: 'Manchester City', shortName: 'Man City', code: 'MCI', logoColor: '#6CABDD', textColor: '#1C2C5B', stadiumName: 'Etihad Stadium (Manchester)', coach: 'Pep Guardiola', country: 'Angleterre' },
  che: { id: 'che', name: 'Chelsea FC', shortName: 'Chelsea', code: 'CHE', logoColor: '#034694', textColor: '#DBA111', stadiumName: 'Stamford Bridge (Londres)', coach: 'Enzo Maresca', country: 'Angleterre' },
  mun: { id: 'mun', name: 'Manchester United', shortName: 'Man United', code: 'MUN', logoColor: '#DA291C', textColor: '#FBE122', stadiumName: 'Old Trafford (Manchester)', coach: 'Rúben Amorim', country: 'Angleterre' },
  tot: { id: 'tot', name: 'Tottenham Hotspur', shortName: 'Tottenham', code: 'TOT', logoColor: '#132257', textColor: '#FFFFFF', stadiumName: 'Tottenham Hotspur Stadium', coach: 'Ange Postecoglou', country: 'Angleterre' },
  avl: { id: 'avl', name: 'Aston Villa', shortName: 'Aston Villa', code: 'AVL', logoColor: '#95BFE5', textColor: '#670E36', stadiumName: 'Villa Park (Birmingham)', coach: 'Unai Emery', country: 'Angleterre' },
  new: { id: 'new', name: 'Newcastle United', shortName: 'Newcastle', code: 'NEW', logoColor: '#241F20', textColor: '#41B6E6', stadiumName: "St. James' Park (Newcastle)", coach: 'Eddie Howe', country: 'Angleterre' },
  bha: { id: 'bha', name: 'Brighton & Hove Albion', shortName: 'Brighton', code: 'BHA', logoColor: '#0057B8', textColor: '#FFCD00', stadiumName: 'Amex Stadium (Brighton)', coach: 'Fabian Hürzeler', country: 'Angleterre' },
  whu: { id: 'whu', name: 'West Ham United', shortName: 'West Ham', code: 'WHU', logoColor: '#7A263A', textColor: '#1BB1E7', stadiumName: 'London Stadium (Londres)', coach: 'Julen Lopetegui', country: 'Angleterre' }
};

export const MATCHES: FootballMatch[] = [
  // ==========================================
  // 1. SERIE A (ITALIE 🇮🇹)
  // ==========================================
  {
    id: 'sa_mil_int',
    league: LEAGUES.seriea,
    homeTeam: TEAMS.mil,
    awayTeam: TEAMS.int,
    matchDateTime: 'En Direct',
    kickoffTime: '20:45',
    dateCategory: 'TODAY',
    timestamp: Date.now() - 1000 * 60 * 67,
    status: 'LIVE',
    isFeatured: true,
    isUserFavorite: true,
    liveState: {
      minute: 67,
      period: '2ème MT',
      homeScore: 2,
      awayScore: 1,
      possessionHome: 48,
      possessionAway: 52,
      shotsHome: 12,
      shotsAway: 11,
      shotsOnTargetHome: 5,
      shotsOnTargetAway: 4,
      cornersHome: 4,
      cornersAway: 6,
      foulsHome: 9,
      foulsAway: 11,
      xGHome: 1.84,
      xGAway: 1.32,
      dangerousAttacksHome: 42,
      dangerousAttacksAway: 46,
      momentumListHome: [40, 55, 65, 50, 70, 60, 75, 65, 80],
      events: [
        { minute: 18, type: 'GOAL', teamId: 'mil', teamName: 'AC Milan', playerPrimary: 'Christian Pulisic', playerSecondary: 'Rafael Leão', description: 'Frappe croisée lucarne opposée suite à une transition rapide.' },
        { minute: 36, type: 'YELLOW_CARD', teamId: 'int', teamName: 'Inter Milan', playerPrimary: 'Nicolò Barella', description: 'Faute tactique au milieu de terrain.' },
        { minute: 42, type: 'GOAL', teamId: 'int', teamName: 'Inter Milan', playerPrimary: 'Lautaro Martínez', playerSecondary: 'Federico Dimarco', description: 'Reprise de volée au second poteau.' },
        { minute: 61, type: 'GOAL', teamId: 'mil', teamName: 'AC Milan', playerPrimary: 'Rafael Leão', description: 'Exploitation individuelle de vitesse et frappe à ras de terre.' }
      ]
    },
    stats30Home: {
      sampleSize: 30,
      wins: 19,
      draws: 6,
      losses: 5,
      winRatePercent: 63.3,
      drawRatePercent: 20.0,
      lossRatePercent: 16.7,
      goalsScored: 59,
      goalsConceded: 31,
      avgGoalsScored: 1.97,
      avgGoalsConceded: 1.03,
      over05Percent: 96.7,
      over15Percent: 83.3,
      over25Percent: 60.0,
      over35Percent: 36.7,
      bttsPercent: 56.7,
      cleanSheetPercent: 40.0,
      failedToScorePercent: 10.0,
      firstGoalScoredPercent: 66.7,
      firstGoalConcededPercent: 33.3,
      homeOrAwayWinRate: 70.0
    },
    stats30Away: {
      sampleSize: 30,
      wins: 21,
      draws: 5,
      losses: 4,
      winRatePercent: 70.0,
      drawRatePercent: 16.7,
      lossRatePercent: 13.3,
      goalsScored: 68,
      goalsConceded: 24,
      avgGoalsScored: 2.27,
      avgGoalsConceded: 0.80,
      over05Percent: 96.7,
      over15Percent: 86.7,
      over25Percent: 63.3,
      over35Percent: 40.0,
      bttsPercent: 50.0,
      cleanSheetPercent: 46.7,
      failedToScorePercent: 6.7,
      firstGoalScoredPercent: 73.3,
      firstGoalConcededPercent: 26.7,
      homeOrAwayWinRate: 66.7
    },
    formHome: {
      last5: [
        { date: '15 Fév', opponentName: 'Empoli', opponentCode: 'EMP', homeScore: 3, awayScore: 0, isHome: true, result: 'WIN', competition: 'Serie A' },
        { date: '09 Fév', opponentName: 'Torino', opponentCode: 'TOR', homeScore: 2, awayScore: 1, isHome: false, result: 'WIN', competition: 'Serie A' },
        { date: '02 Fév', opponentName: 'Juventus', opponentCode: 'JUV', homeScore: 1, awayScore: 1, isHome: true, result: 'DRAW', competition: 'Serie A' },
        { date: '26 Jan', opponentName: 'Parma', opponentCode: 'PAR', homeScore: 3, awayScore: 2, isHome: false, result: 'WIN', competition: 'Serie A' },
        { date: '19 Jan', opponentName: 'Cagliari', opponentCode: 'CAG', homeScore: 2, awayScore: 0, isHome: true, result: 'WIN', competition: 'Serie A' }
      ],
      last10: [],
      last15: [],
      last30: []
    },
    formAway: {
      last5: [
        { date: '16 Fév', opponentName: 'Fiorentina', opponentCode: 'FIO', homeScore: 2, awayScore: 1, isHome: true, result: 'WIN', competition: 'Serie A' },
        { date: '09 Fév', opponentName: 'Lazio', opponentCode: 'LAZ', homeScore: 3, awayScore: 1, isHome: false, result: 'WIN', competition: 'Serie A' },
        { date: '01 Fév', opponentName: 'Monza', opponentCode: 'MON', homeScore: 4, awayScore: 0, isHome: true, result: 'WIN', competition: 'Serie A' },
        { date: '25 Jan', opponentName: 'Lecce', opponentCode: 'LEC', homeScore: 2, awayScore: 0, isHome: false, result: 'WIN', competition: 'Serie A' },
        { date: '18 Jan', opponentName: 'Arsenal', opponentCode: 'ARS', homeScore: 1, awayScore: 0, isHome: true, result: 'WIN', competition: 'UCL' }
      ],
      last10: [],
      last15: [],
      last30: []
    },
    h2h: {
      totalMatches: 30,
      teamAWins: 10,
      draws: 7,
      teamBWins: 13,
      teamAGoals: 36,
      teamBGoals: 44,
      over25Percent: 60.0,
      bttsPercent: 53.3,
      cleanSheetAPercent: 26.7,
      cleanSheetBPercent: 36.7,
      recentClashes: [
        { date: '22 Sep 2025', competition: 'Serie A', homeTeamId: 'int', awayTeamId: 'mil', homeScore: 1, awayScore: 2, htScore: '1-1' },
        { date: '22 Avr 2025', competition: 'Serie A', homeTeamId: 'mil', awayTeamId: 'int', homeScore: 1, awayScore: 2, htScore: '0-1' },
        { date: '16 Sep 2024', competition: 'Serie A', homeTeamId: 'int', awayTeamId: 'mil', homeScore: 5, awayScore: 1, htScore: '2-0' }
      ]
    },
    halfTimeStats: {
      avgGoalsFirstHalf: 1.25,
      over05HtPercent: 83.3,
      over15HtPercent: 43.3,
      score00Percent: 16.7,
      score10Percent: 30.0,
      score01Percent: 26.7,
      score11Percent: 16.7,
      score20Percent: 6.7,
      score02Percent: 3.3,
      mostProbableScore: '1 - 1',
      htConfidenceScore: 82
    },
    frequentScores: {
      overallTopScores: [
        { score: '2-1', count: 6, sampleSize: 30, percentage: 20.0 },
        { score: '1-1', count: 5, sampleSize: 30, percentage: 16.7 },
        { score: '1-0', count: 4, sampleSize: 30, percentage: 13.3 },
        { score: '2-0', count: 4, sampleSize: 30, percentage: 13.3 }
      ],
      homeOnlyScores: [
        { score: '2-1', count: 4, sampleSize: 15, percentage: 26.7 },
        { score: '2-0', count: 3, sampleSize: 15, percentage: 20.0 }
      ],
      awayOnlyScores: [
        { score: '1-2', count: 3, sampleSize: 15, percentage: 20.0 },
        { score: '0-2', count: 3, sampleSize: 15, percentage: 20.0 }
      ],
      h2hTopScores: [
        { score: '1-2', count: 4, sampleSize: 10, percentage: 40.0 },
        { score: '2-1', count: 2, sampleSize: 10, percentage: 20.0 }
      ],
      halfTimeTopScores: [
        { score: '1-1', count: 8, sampleSize: 30, percentage: 26.7 },
        { score: '1-0', count: 7, sampleSize: 30, percentage: 23.3 }
      ]
    },
    homePlayers: [
      { id: 'mil_p1', name: 'Rafael Leão', number: 10, position: 'Ailier Gauche', goals: 12, assists: 8, matches: 22, minutesPlayed: 1840, rating: 8.3, isKeyPlayer: true },
      { id: 'mil_p2', name: 'Christian Pulisic', number: 11, position: 'Ailier Droit', goals: 10, assists: 6, matches: 21, minutesPlayed: 1680, rating: 7.9, isKeyPlayer: true }
    ],
    awayPlayers: [
      { id: 'int_p1', name: 'Lautaro Martínez', number: 10, position: 'Attaquant', goals: 16, assists: 4, matches: 23, minutesPlayed: 1910, rating: 8.6, isKeyPlayer: true },
      { id: 'int_p2', name: 'Marcus Thuram', number: 9, position: 'Attaquant', goals: 11, assists: 7, matches: 22, minutesPlayed: 1750, rating: 8.1, isKeyPlayer: true }
    ],
    homeAbsences: [
      { playerId: 'mil_abs1', playerName: 'Ismaël Bennacer', teamId: 'mil', reason: 'Blessure Mollet', expectedReturn: '15 Mars', importance: 'MAJEURE', tacticalImpactDescription: 'Perte de fluidité dans la première relance axiale.' }
    ],
    awayAbsences: [
      { playerId: 'int_abs1', playerName: 'Hakan Çalhanoğlu', teamId: 'int', reason: 'Suspension Cartons Jaunes', expectedReturn: 'Match suivant', importance: 'CRITIQUE', tacticalImpactDescription: 'Absence du maître à jouer des coups de pied arrêtés.' }
    ],
    odds: [
      { market: '1X2 Temps Réglementaire', selection: 'AC Milan', currentOdds: 2.75, previousOdds: 2.90, variationPercent: -5.1, bookmaker: 'Betclic' },
      { market: '1X2 Temps Réglementaire', selection: 'Match Nul', currentOdds: 3.30, previousOdds: 3.20, variationPercent: +3.1, bookmaker: 'Winamax' },
      { market: '1X2 Temps Réglementaire', selection: 'Inter Milan', currentOdds: 2.50, previousOdds: 2.45, variationPercent: +2.0, bookmaker: 'Unibet' },
      { market: 'Total Buts', selection: 'Plus de 2.5 Buts', currentOdds: 1.82, previousOdds: 1.95, variationPercent: -6.6, bookmaker: 'Betclic' }
    ],
    valueBets: [
      {
        id: 'vb_sa_1',
        market: 'Les Deux Équipes Marquent & Plus de 2.5 Buts',
        selection: 'Oui & Over 2.5',
        currentOdds: 2.10,
        dataEstimatedProbabilityPercent: 57.5,
        impliedProbabilityPercent: 47.6,
        edgeValuePercent: 20.8,
        quality: 'EXCELLENT',
        explanation: 'Dans 63.3% des derbys milanais récents, les deux attaques trouvent la faille avec au moins 3 buts inscrits.'
      }
    ],
    synthesis: {
      mainPredictionTitle: 'Les 2 Équipes Marquent (BTTS)',
      mainPredictionMarket: 'BTTS Oui',
      mainPredictionOdds: 1.70,
      overallConfidenceScore: 84,
      secondaryPrediction: 'Over 2.5 Buts au match',
      secondaryPredictionOdds: 1.82,
      probableHalfTimeScore: '1 - 1',
      probableFullTimeScore: '2 - 2',
      formScoreA: 78,
      formScoreB: 82,
      attackScoreA: 83,
      attackScoreB: 87,
      defenseScoreA: 72,
      defenseScoreB: 79,
      halfTimeIndex: 75,
      aiAnalyticalSummary: 'Derby della Madonnina à très haute intensité offensive. Les dynamiques de pressing haut favorisent des transitions rapides des deux côtés.'
    }
  },
  {
    id: 'sa_juv_nap',
    league: LEAGUES.seriea,
    homeTeam: TEAMS.juv,
    awayTeam: TEAMS.nap,
    matchDateTime: "Aujourd'hui 18:30",
    kickoffTime: '18:30',
    dateCategory: 'TODAY',
    timestamp: Date.now() + 1000 * 60 * 60 * 3,
    status: 'SCHEDULED',
    isFeatured: true,
    isUserFavorite: false,
    stats30Home: {
      sampleSize: 30,
      wins: 18,
      draws: 9,
      losses: 3,
      winRatePercent: 60.0,
      drawRatePercent: 30.0,
      lossRatePercent: 10.0,
      goalsScored: 52,
      goalsConceded: 21,
      avgGoalsScored: 1.73,
      avgGoalsConceded: 0.70,
      over05Percent: 93.3,
      over15Percent: 76.7,
      over25Percent: 46.7,
      over35Percent: 23.3,
      bttsPercent: 43.3,
      cleanSheetPercent: 53.3,
      failedToScorePercent: 10.0,
      firstGoalScoredPercent: 63.3,
      firstGoalConcededPercent: 26.7,
      homeOrAwayWinRate: 66.7
    },
    stats30Away: {
      sampleSize: 30,
      wins: 20,
      draws: 5,
      losses: 5,
      winRatePercent: 66.7,
      drawRatePercent: 16.7,
      lossRatePercent: 16.7,
      goalsScored: 56,
      goalsConceded: 23,
      avgGoalsScored: 1.87,
      avgGoalsConceded: 0.77,
      over05Percent: 93.3,
      over15Percent: 80.0,
      over25Percent: 50.0,
      over35Percent: 26.7,
      bttsPercent: 40.0,
      cleanSheetPercent: 50.0,
      failedToScorePercent: 13.3,
      firstGoalScoredPercent: 70.0,
      firstGoalConcededPercent: 23.3,
      homeOrAwayWinRate: 60.0
    },
    formHome: {
      last5: [
        { date: '15 Fév', opponentName: 'Verona', opponentCode: 'VER', homeScore: 2, awayScore: 0, isHome: true, result: 'WIN', competition: 'Serie A' },
        { date: '08 Fév', opponentName: 'Como', opponentCode: 'COM', homeScore: 1, awayScore: 1, isHome: false, result: 'DRAW', competition: 'Serie A' },
        { date: '02 Fév', opponentName: 'Milan', opponentCode: 'MIL', homeScore: 1, awayScore: 1, isHome: false, result: 'DRAW', competition: 'Serie A' },
        { date: '26 Jan', opponentName: 'Monza', opponentCode: 'MON', homeScore: 2, awayScore: 0, isHome: true, result: 'WIN', competition: 'Serie A' },
        { date: '18 Jan', opponentName: 'Aston Villa', opponentCode: 'AVL', homeScore: 0, awayScore: 0, isHome: false, result: 'DRAW', competition: 'UCL' }
      ],
      last10: [],
      last15: [],
      last30: []
    },
    formAway: {
      last5: [
        { date: '16 Fév', opponentName: 'Lazio', opponentCode: 'LAZ', homeScore: 2, awayScore: 0, isHome: true, result: 'WIN', competition: 'Serie A' },
        { date: '09 Fév', opponentName: 'Udinese', opponentCode: 'UDI', homeScore: 1, awayScore: 1, isHome: false, result: 'DRAW', competition: 'Serie A' },
        { date: '01 Fév', opponentName: 'Roma', opponentCode: 'ROM', homeScore: 1, awayScore: 0, isHome: true, result: 'WIN', competition: 'Serie A' },
        { date: '25 Jan', opponentName: 'Atalanta', opponentCode: 'ATA', homeScore: 0, awayScore: 1, isHome: false, result: 'LOSS', competition: 'Serie A' },
        { date: '18 Jan', opponentName: 'Cagliari', opponentCode: 'CAG', homeScore: 3, awayScore: 0, isHome: true, result: 'WIN', competition: 'Serie A' }
      ],
      last10: [],
      last15: [],
      last30: []
    },
    h2h: {
      totalMatches: 30,
      teamAWins: 14,
      draws: 6,
      teamBWins: 10,
      teamAGoals: 42,
      teamBGoals: 36,
      over25Percent: 43.3,
      bttsPercent: 46.7,
      cleanSheetAPercent: 36.7,
      cleanSheetBPercent: 30.0,
      recentClashes: [
        { date: '21 Sep 2025', competition: 'Serie A', homeTeamId: 'juv', awayTeamId: 'nap', homeScore: 0, awayScore: 0, htScore: '0-0' },
        { date: '03 Mar 2025', competition: 'Serie A', homeTeamId: 'nap', awayTeamId: 'juv', homeScore: 2, awayScore: 1, htScore: '1-0' },
        { date: '08 Dec 2024', competition: 'Serie A', homeTeamId: 'juv', awayTeamId: 'nap', homeScore: 1, awayScore: 0, htScore: '0-0' }
      ]
    },
    halfTimeStats: {
      avgGoalsFirstHalf: 0.85,
      over05HtPercent: 66.7,
      over15HtPercent: 23.3,
      score00Percent: 40.0,
      score10Percent: 26.7,
      score01Percent: 20.0,
      score11Percent: 10.0,
      score20Percent: 3.3,
      score02Percent: 0.0,
      mostProbableScore: '0 - 0',
      htConfidenceScore: 88
    },
    frequentScores: {
      overallTopScores: [
        { score: '1-0', count: 8, sampleSize: 30, percentage: 26.7 },
        { score: '1-1', count: 7, sampleSize: 30, percentage: 23.3 },
        { score: '0-0', count: 5, sampleSize: 30, percentage: 16.7 },
        { score: '2-0', count: 4, sampleSize: 30, percentage: 13.3 }
      ],
      homeOnlyScores: [{ score: '1-0', count: 5, sampleSize: 15, percentage: 33.3 }],
      awayOnlyScores: [{ score: '0-1', count: 4, sampleSize: 15, percentage: 26.7 }],
      h2hTopScores: [{ score: '1-0', count: 4, sampleSize: 10, percentage: 40.0 }],
      halfTimeTopScores: [{ score: '0-0', count: 12, sampleSize: 30, percentage: 40.0 }]
    },
    homePlayers: [
      { id: 'juv_p1', name: 'Dušan Vlahović', number: 9, position: 'Attaquant', goals: 13, assists: 3, matches: 21, minutesPlayed: 1720, rating: 8.0, isKeyPlayer: true }
    ],
    awayPlayers: [
      { id: 'nap_p1', name: 'Romelu Lukaku', number: 9, position: 'Attaquant', goals: 12, assists: 5, matches: 20, minutesPlayed: 1650, rating: 8.1, isKeyPlayer: true },
      { id: 'nap_p2', name: 'Khvicha Kvaratskhelia', number: 77, position: 'Ailier', goals: 9, assists: 7, matches: 22, minutesPlayed: 1810, rating: 8.4, isKeyPlayer: true }
    ],
    homeAbsences: [
      { playerId: 'juv_abs1', playerName: 'Bremer', teamId: 'juv', reason: 'Blessure Ligament Croisé', expectedReturn: 'Mai', importance: 'CRITIQUE', tacticalImpactDescription: 'Perte du patron de la défense axiale.' }
    ],
    awayAbsences: [],
    odds: [
      { market: '1X2', selection: 'Juventus', currentOdds: 2.35, previousOdds: 2.40, variationPercent: -2.1, bookmaker: 'Betclic' },
      { market: '1X2', selection: 'Nul', currentOdds: 3.10, previousOdds: 3.05, variationPercent: +1.6, bookmaker: 'Winamax' },
      { market: '1X2', selection: 'Napoli', currentOdds: 3.20, previousOdds: 3.10, variationPercent: +3.2, bookmaker: 'Unibet' }
    ],
    valueBets: [
      {
        id: 'vb_sa_2',
        market: 'Moins de 2.5 Buts',
        selection: 'Under 2.5 Buts',
        currentOdds: 1.72,
        dataEstimatedProbabilityPercent: 66.0,
        impliedProbabilityPercent: 58.1,
        edgeValuePercent: 13.5,
        quality: 'EXCELLENT',
        explanation: 'Deux des meilleures défenses d\'Italie (0.70 et 0.77 but/match) se neutralisent fréquemment.'
      }
    ],
    synthesis: {
      mainPredictionTitle: 'Moins de 2.5 Buts (Under 2.5)',
      mainPredictionMarket: 'Under 2.5',
      mainPredictionOdds: 1.72,
      overallConfidenceScore: 88,
      secondaryPrediction: 'Score Exact Mi-Temps : 0 - 0',
      secondaryPredictionOdds: 2.45,
      probableHalfTimeScore: '0 - 0',
      probableFullTimeScore: '1 - 0',
      formScoreA: 76,
      formScoreB: 79,
      attackScoreA: 74,
      attackScoreB: 77,
      defenseScoreA: 91,
      defenseScoreB: 88,
      halfTimeIndex: 88,
      aiAnalyticalSummary: 'Bataille tactique très serrée attendue. Juventus et Napoli affichent les plus faibles taux de buts concédés en première mi-temps de Serie A.'
    }
  },
  {
    id: 'sa_bol_tor',
    league: LEAGUES.seriea,
    homeTeam: TEAMS.bol,
    awayTeam: TEAMS.tor,
    matchDateTime: 'Terminé',
    kickoffTime: '15:00',
    dateCategory: 'YESTERDAY',
    finalScore: '1 - 0',
    timestamp: Date.now() - 1000 * 60 * 60 * 26,
    status: 'FINISHED',
    isFeatured: false,
    isUserFavorite: false,
    stats30Home: { sampleSize: 30, wins: 14, draws: 10, losses: 6, winRatePercent: 46.7, drawRatePercent: 33.3, lossRatePercent: 20.0, goalsScored: 44, goalsConceded: 29, avgGoalsScored: 1.47, avgGoalsConceded: 0.97, over05Percent: 90.0, over15Percent: 73.3, over25Percent: 43.3, over35Percent: 20.0, bttsPercent: 46.7, cleanSheetPercent: 43.3, failedToScorePercent: 16.7, firstGoalScoredPercent: 53.3, firstGoalConcededPercent: 33.3, homeOrAwayWinRate: 53.3 },
    stats30Away: { sampleSize: 30, wins: 11, draws: 9, losses: 10, winRatePercent: 36.7, drawRatePercent: 30.0, lossRatePercent: 33.3, goalsScored: 35, goalsConceded: 34, avgGoalsScored: 1.17, avgGoalsConceded: 1.13, over05Percent: 86.7, over15Percent: 70.0, over25Percent: 40.0, over35Percent: 16.7, bttsPercent: 43.3, cleanSheetPercent: 33.3, failedToScorePercent: 26.7, firstGoalScoredPercent: 43.3, firstGoalConcededPercent: 43.3, homeOrAwayWinRate: 33.3 },
    formHome: { last5: [], last10: [], last15: [], last30: [] },
    formAway: { last5: [], last10: [], last15: [], last30: [] },
    h2h: { totalMatches: 20, teamAWins: 8, draws: 7, teamBWins: 5, teamAGoals: 24, teamBGoals: 19, over25Percent: 35.0, bttsPercent: 45.0, cleanSheetAPercent: 40.0, cleanSheetBPercent: 30.0, recentClashes: [] },
    halfTimeStats: { avgGoalsFirstHalf: 0.70, over05HtPercent: 55.0, over15HtPercent: 15.0, score00Percent: 50.0, score10Percent: 25.0, score01Percent: 15.0, score11Percent: 5.0, score20Percent: 5.0, score02Percent: 0.0, mostProbableScore: '0 - 0', htConfidenceScore: 84 },
    frequentScores: { overallTopScores: [{ score: '1-0', count: 7, sampleSize: 30, percentage: 23.3 }], homeOnlyScores: [], awayOnlyScores: [], h2hTopScores: [], halfTimeTopScores: [] },
    homePlayers: [],
    awayPlayers: [],
    homeAbsences: [],
    awayAbsences: [],
    odds: [{ market: '1X2', selection: 'Bologna', currentOdds: 1.95, previousOdds: 2.05, variationPercent: -4.8, bookmaker: 'Betclic' }],
    valueBets: [],
    synthesis: {
      mainPredictionTitle: 'Victoire Bologna ou Nul & Under 2.5',
      mainPredictionMarket: '1X + Under 2.5',
      mainPredictionOdds: 1.62,
      overallConfidenceScore: 81,
      secondaryPrediction: 'Moins de 2.5 Buts',
      secondaryPredictionOdds: 1.58,
      probableHalfTimeScore: '0 - 0',
      probableFullTimeScore: '1 - 0',
      formScoreA: 72,
      formScoreB: 65,
      attackScoreA: 68,
      attackScoreB: 62,
      defenseScoreA: 82,
      defenseScoreB: 75,
      halfTimeIndex: 85,
      aiAnalyticalSummary: 'Bologna solide à domicile et concrétise son avantage en 2nde période.'
    }
  },

  // ==========================================
  // 2. LALIGA (ESPAGNE 🇪🇸)
  // ==========================================
  {
    id: 'liga_rma_bar',
    league: LEAGUES.liga,
    homeTeam: TEAMS.rma,
    awayTeam: TEAMS.bar,
    matchDateTime: 'En Direct',
    kickoffTime: '21:00',
    dateCategory: 'TODAY',
    timestamp: Date.now() - 1000 * 60 * 52,
    status: 'LIVE',
    isFeatured: true,
    isUserFavorite: true,
    liveState: {
      minute: 52,
      period: '2ème MT',
      homeScore: 1,
      awayScore: 1,
      possessionHome: 46,
      possessionAway: 54,
      shotsHome: 10,
      shotsAway: 13,
      shotsOnTargetHome: 4,
      shotsOnTargetAway: 6,
      cornersHome: 5,
      cornersAway: 7,
      foulsHome: 8,
      foulsAway: 10,
      xGHome: 1.45,
      xGAway: 1.78,
      dangerousAttacksHome: 39,
      dangerousAttacksAway: 51,
      momentumListHome: [50, 45, 60, 40, 65, 50, 55],
      events: [
        { minute: 22, type: 'GOAL', teamId: 'rma', teamName: 'Real Madrid', playerPrimary: 'Vinícius Júnior', playerSecondary: 'Jude Bellingham', description: 'Accélération foudroyante côté gauche et piqué sublime.' },
        { minute: 39, type: 'GOAL', teamId: 'bar', teamName: 'FC Barcelone', playerPrimary: 'Robert Lewandowski', playerSecondary: 'Lamine Yamal', description: 'Centre au cordeau de Yamal, tête puissante de Lewandowski.' }
      ]
    },
    stats30Home: { sampleSize: 30, wins: 22, draws: 5, losses: 3, winRatePercent: 73.3, drawRatePercent: 16.7, lossRatePercent: 10.0, goalsScored: 72, goalsConceded: 27, avgGoalsScored: 2.40, avgGoalsConceded: 0.90, over05Percent: 96.7, over15Percent: 86.7, over25Percent: 66.7, over35Percent: 46.7, bttsPercent: 53.3, cleanSheetPercent: 46.7, failedToScorePercent: 6.7, firstGoalScoredPercent: 76.7, firstGoalConcededPercent: 23.3, homeOrAwayWinRate: 80.0 },
    stats30Away: { sampleSize: 30, wins: 23, draws: 3, losses: 4, winRatePercent: 76.7, drawRatePercent: 10.0, lossRatePercent: 13.3, goalsScored: 84, goalsConceded: 32, avgGoalsScored: 2.80, avgGoalsConceded: 1.07, over05Percent: 100.0, over15Percent: 93.3, over25Percent: 76.7, over35Percent: 53.3, bttsPercent: 60.0, cleanSheetPercent: 40.0, failedToScorePercent: 3.3, firstGoalScoredPercent: 80.0, firstGoalConcededPercent: 20.0, homeOrAwayWinRate: 73.3 },
    formHome: { last5: [], last10: [], last15: [], last30: [] },
    formAway: { last5: [], last10: [], last15: [], last30: [] },
    h2h: { totalMatches: 30, teamAWins: 14, draws: 4, teamBWins: 12, teamAGoals: 52, teamBGoals: 49, over25Percent: 73.3, bttsPercent: 63.3, cleanSheetAPercent: 26.7, cleanSheetBPercent: 23.3, recentClashes: [] },
    halfTimeStats: { avgGoalsFirstHalf: 1.45, over05HtPercent: 86.7, over15HtPercent: 53.3, score00Percent: 13.3, score10Percent: 26.7, score01Percent: 26.7, score11Percent: 23.3, score20Percent: 6.7, score02Percent: 3.3, mostProbableScore: '1 - 1', htConfidenceScore: 86 },
    frequentScores: { overallTopScores: [{ score: '2-1', count: 6, sampleSize: 30, percentage: 20.0 }, { score: '3-1', count: 5, sampleSize: 30, percentage: 16.7 }], homeOnlyScores: [], awayOnlyScores: [], h2hTopScores: [], halfTimeTopScores: [] },
    homePlayers: [
      { id: 'rma_p1', name: 'Kylian Mbappé', number: 9, position: 'Attaquant', goals: 18, assists: 5, matches: 22, minutesPlayed: 1890, rating: 8.7, isKeyPlayer: true },
      { id: 'rma_p2', name: 'Vinícius Júnior', number: 7, position: 'Ailier', goals: 15, assists: 9, matches: 21, minutesPlayed: 1780, rating: 8.8, isKeyPlayer: true }
    ],
    awayPlayers: [
      { id: 'bar_p1', name: 'Lamine Yamal', number: 19, position: 'Ailier Droit', goals: 11, assists: 14, matches: 23, minutesPlayed: 1920, rating: 8.9, isKeyPlayer: true },
      { id: 'bar_p2', name: 'Robert Lewandowski', number: 9, position: 'Attaquant', goals: 21, assists: 3, matches: 23, minutesPlayed: 1950, rating: 8.7, isKeyPlayer: true }
    ],
    homeAbsences: [],
    awayAbsences: [],
    odds: [
      { market: '1X2', selection: 'Real Madrid', currentOdds: 2.15, previousOdds: 2.25, variationPercent: -4.4, bookmaker: 'Betclic' },
      { market: '1X2', selection: 'Match Nul', currentOdds: 3.75, previousOdds: 3.60, variationPercent: +4.1, bookmaker: 'Winamax' },
      { market: '1X2', selection: 'Barcelone', currentOdds: 3.10, previousOdds: 3.00, variationPercent: +3.3, bookmaker: 'Unibet' }
    ],
    valueBets: [
      {
        id: 'vb_liga_1',
        market: 'Plus de 3.5 Buts',
        selection: 'Over 3.5 Buts',
        currentOdds: 2.25,
        dataEstimatedProbabilityPercent: 54.0,
        impliedProbabilityPercent: 44.4,
        edgeValuePercent: 21.6,
        quality: 'EXCELLENT',
        explanation: 'Dans 73% des Clásicos récents, 3 buts ou plus sont marqués compte tenu de la ligne défensive haute du Barça.'
      }
    ],
    synthesis: {
      mainPredictionTitle: 'Les Deux Équipes Marquent & Over 2.5',
      mainPredictionMarket: 'BTTS + Over 2.5',
      mainPredictionOdds: 1.65,
      overallConfidenceScore: 89,
      secondaryPrediction: 'Over 1.5 Buts en 2nde Mi-Temps',
      secondaryPredictionOdds: 1.75,
      probableHalfTimeScore: '1 - 1',
      probableFullTimeScore: '2 - 2',
      formScoreA: 88,
      formScoreB: 91,
      attackScoreA: 95,
      attackScoreB: 97,
      defenseScoreA: 78,
      defenseScoreB: 74,
      halfTimeIndex: 78,
      aiAnalyticalSummary: 'El Clásico au sommet. Les deux meilleures attaques d\'Europe s\'affrontent avec un potentiel de transition vertical exceptionnel.'
    }
  },
  {
    id: 'liga_atm_sev',
    league: LEAGUES.liga,
    homeTeam: TEAMS.atm,
    awayTeam: TEAMS.sev,
    matchDateTime: "Aujourd'hui 21:00",
    kickoffTime: '21:00',
    dateCategory: 'TODAY',
    timestamp: Date.now() + 1000 * 60 * 60 * 5.5,
    status: 'SCHEDULED',
    isFeatured: false,
    isUserFavorite: false,
    stats30Home: { sampleSize: 30, wins: 20, draws: 7, losses: 3, winRatePercent: 66.7, drawRatePercent: 23.3, lossRatePercent: 10.0, goalsScored: 58, goalsConceded: 20, avgGoalsScored: 1.93, avgGoalsConceded: 0.67, over05Percent: 93.3, over15Percent: 80.0, over25Percent: 53.3, over35Percent: 26.7, bttsPercent: 43.3, cleanSheetPercent: 56.7, failedToScorePercent: 6.7, firstGoalScoredPercent: 70.0, firstGoalConcededPercent: 23.3, homeOrAwayWinRate: 73.3 },
    stats30Away: { sampleSize: 30, wins: 11, draws: 8, losses: 11, winRatePercent: 36.7, drawRatePercent: 26.7, lossRatePercent: 36.7, goalsScored: 38, goalsConceded: 42, avgGoalsScored: 1.27, avgGoalsConceded: 1.40, over05Percent: 90.0, over15Percent: 76.7, over25Percent: 46.7, over35Percent: 23.3, bttsPercent: 50.0, cleanSheetPercent: 26.7, failedToScorePercent: 23.3, firstGoalScoredPercent: 43.3, firstGoalConcededPercent: 50.0, homeOrAwayWinRate: 26.7 },
    formHome: { last5: [], last10: [], last15: [], last30: [] },
    formAway: { last5: [], last10: [], last15: [], last30: [] },
    h2h: { totalMatches: 25, teamAWins: 14, draws: 6, teamBWins: 5, teamAGoals: 41, teamBGoals: 22, over25Percent: 48.0, bttsPercent: 48.0, cleanSheetAPercent: 44.0, cleanSheetBPercent: 24.0, recentClashes: [] },
    halfTimeStats: { avgGoalsFirstHalf: 1.05, over05HtPercent: 73.3, over15HtPercent: 36.7, score00Percent: 26.7, score10Percent: 36.7, score01Percent: 16.7, score11Percent: 13.3, score20Percent: 6.7, score02Percent: 0.0, mostProbableScore: '1 - 0', htConfidenceScore: 85 },
    frequentScores: { overallTopScores: [{ score: '2-0', count: 7, sampleSize: 30, percentage: 23.3 }, { score: '1-0', count: 6, sampleSize: 30, percentage: 20.0 }], homeOnlyScores: [], awayOnlyScores: [], h2hTopScores: [], halfTimeTopScores: [] },
    homePlayers: [
      { id: 'atm_p1', name: 'Antoine Griezmann', number: 7, position: 'Attaquant', goals: 13, assists: 9, matches: 23, minutesPlayed: 1850, rating: 8.5, isKeyPlayer: true }
    ],
    awayPlayers: [],
    homeAbsences: [],
    awayAbsences: [],
    odds: [{ market: '1X2', selection: 'Atlético', currentOdds: 1.52, previousOdds: 1.58, variationPercent: -3.8, bookmaker: 'Betclic' }],
    valueBets: [],
    synthesis: {
      mainPredictionTitle: 'Victoire Atlético de Madrid',
      mainPredictionMarket: '1X2 : 1',
      mainPredictionOdds: 1.52,
      overallConfidenceScore: 87,
      secondaryPrediction: 'Atlético marque dans les 2 Mi-Temps',
      secondaryPredictionOdds: 2.20,
      probableHalfTimeScore: '1 - 0',
      probableFullTimeScore: '2 - 0',
      formScoreA: 84,
      formScoreB: 64,
      attackScoreA: 82,
      attackScoreB: 68,
      defenseScoreA: 92,
      defenseScoreB: 69,
      halfTimeIndex: 82,
      aiAnalyticalSummary: 'Solidité défensive impressionnante de l\'Atlético au Metropolitano.'
    }
  },

  // ==========================================
  // 3. LIGUE 1 (FRANCE 🇫🇷)
  // ==========================================
  {
    id: 'l1_psg_om',
    league: LEAGUES.l1,
    homeTeam: TEAMS.psg,
    awayTeam: TEAMS.om,
    matchDateTime: 'En Direct',
    kickoffTime: '21:00',
    dateCategory: 'TODAY',
    timestamp: Date.now() - 1000 * 60 * 78,
    status: 'LIVE',
    isFeatured: true,
    isUserFavorite: true,
    liveState: {
      minute: 78,
      period: '2ème MT',
      homeScore: 2,
      awayScore: 1,
      possessionHome: 62,
      possessionAway: 38,
      shotsHome: 16,
      shotsAway: 8,
      shotsOnTargetHome: 7,
      shotsOnTargetAway: 3,
      cornersHome: 8,
      cornersAway: 3,
      foulsHome: 11,
      foulsAway: 14,
      xGHome: 2.24,
      xGAway: 0.98,
      dangerousAttacksHome: 58,
      dangerousAttacksAway: 28,
      momentumListHome: [60, 70, 65, 80, 75, 85, 70, 75],
      events: [
        { minute: 14, type: 'GOAL', teamId: 'psg', teamName: 'Paris SG', playerPrimary: 'Bradley Barcola', playerSecondary: 'Ousmane Dembélé', description: 'Frappe enroulée poteau rentrant.' },
        { minute: 44, type: 'GOAL', teamId: 'om', teamName: 'Marseille', playerPrimary: 'Mason Greenwood', playerSecondary: 'Pierre-Emile Højbjerg', description: 'Contre-attaque éclair et tir au premier poteau.' },
        { minute: 68, type: 'GOAL', teamId: 'psg', teamName: 'Paris SG', playerPrimary: 'Ousmane Dembélé', playerSecondary: 'Vitinha', description: 'Reprise instantanée à l\'entrée de la surface.' }
      ]
    },
    stats30Home: { sampleSize: 30, wins: 22, draws: 5, losses: 3, winRatePercent: 73.3, drawRatePercent: 16.7, lossRatePercent: 10.0, goalsScored: 74, goalsConceded: 26, avgGoalsScored: 2.47, avgGoalsConceded: 0.87, over05Percent: 96.7, over15Percent: 86.7, over25Percent: 66.7, over35Percent: 43.3, bttsPercent: 56.7, cleanSheetPercent: 43.3, failedToScorePercent: 6.7, firstGoalScoredPercent: 80.0, firstGoalConcededPercent: 20.0, homeOrAwayWinRate: 80.0 },
    stats30Away: { sampleSize: 30, wins: 17, draws: 6, losses: 7, winRatePercent: 56.7, drawRatePercent: 20.0, lossRatePercent: 23.3, goalsScored: 58, goalsConceded: 35, avgGoalsScored: 1.93, avgGoalsConceded: 1.17, over05Percent: 93.3, over15Percent: 83.3, over25Percent: 60.0, over35Percent: 36.7, bttsPercent: 63.3, cleanSheetPercent: 30.0, failedToScorePercent: 13.3, firstGoalScoredPercent: 63.3, firstGoalConcededPercent: 36.7, homeOrAwayWinRate: 53.3 },
    formHome: { last5: [], last10: [], last15: [], last30: [] },
    formAway: { last5: [], last10: [], last15: [], last30: [] },
    h2h: { totalMatches: 30, teamAWins: 20, draws: 5, teamBWins: 5, teamAGoals: 62, teamBGoals: 24, over25Percent: 63.3, bttsPercent: 50.0, cleanSheetAPercent: 46.7, cleanSheetBPercent: 16.7, recentClashes: [] },
    halfTimeStats: { avgGoalsFirstHalf: 1.35, over05HtPercent: 83.3, over15HtPercent: 50.0, score00Percent: 16.7, score10Percent: 33.3, score01Percent: 20.0, score11Percent: 20.0, score20Percent: 6.7, score02Percent: 3.3, mostProbableScore: '1 - 1', htConfidenceScore: 84 },
    frequentScores: { overallTopScores: [{ score: '2-1', count: 7, sampleSize: 30, percentage: 23.3 }, { score: '3-1', count: 5, sampleSize: 30, percentage: 16.7 }], homeOnlyScores: [], awayOnlyScores: [], h2hTopScores: [], halfTimeTopScores: [] },
    homePlayers: [
      { id: 'psg_p1', name: 'Ousmane Dembélé', number: 10, position: 'Ailier Droit', goals: 11, assists: 13, matches: 22, minutesPlayed: 1780, rating: 8.6, isKeyPlayer: true },
      { id: 'psg_p2', name: 'Bradley Barcola', number: 29, position: 'Ailier Gauche', goals: 14, assists: 7, matches: 23, minutesPlayed: 1850, rating: 8.5, isKeyPlayer: true }
    ],
    awayPlayers: [
      { id: 'om_p1', name: 'Mason Greenwood', number: 10, position: 'Attaquant', goals: 14, assists: 5, matches: 22, minutesPlayed: 1830, rating: 8.4, isKeyPlayer: true }
    ],
    homeAbsences: [],
    awayAbsences: [],
    odds: [
      { market: '1X2', selection: 'Paris SG', currentOdds: 1.48, previousOdds: 1.55, variationPercent: -4.5, bookmaker: 'Betclic' },
      { market: '1X2', selection: 'Nul', currentOdds: 4.60, previousOdds: 4.40, variationPercent: +4.5, bookmaker: 'Winamax' },
      { market: '1X2', selection: 'Marseille', currentOdds: 6.20, previousOdds: 5.80, variationPercent: +6.9, bookmaker: 'Unibet' }
    ],
    valueBets: [
      {
        id: 'vb_l1_1',
        market: 'Paris SG & Over 1.5 Buts',
        selection: 'PSG & Over 1.5',
        currentOdds: 1.95,
        dataEstimatedProbabilityPercent: 62.0,
        impliedProbabilityPercent: 51.3,
        edgeValuePercent: 20.9,
        quality: 'EXCELLENT',
        explanation: 'PSG marque en moyenne 2.47 buts par match au Parc des Princes.'
      }
    ],
    synthesis: {
      mainPredictionTitle: 'Victoire Paris SG & Plus de 1.5 Buts',
      mainPredictionMarket: 'PSG & Over 1.5',
      mainPredictionOdds: 1.72,
      overallConfidenceScore: 88,
      secondaryPrediction: 'Les Deux Équipes Marquent (BTTS)',
      secondaryPredictionOdds: 1.70,
      probableHalfTimeScore: '1 - 1',
      probableFullTimeScore: '2 - 1',
      formScoreA: 87,
      formScoreB: 76,
      attackScoreA: 92,
      attackScoreB: 83,
      defenseScoreA: 81,
      defenseScoreB: 70,
      halfTimeIndex: 80,
      aiAnalyticalSummary: 'Le Classique au Parc des Princes. La maîtrise collective et la profondeur du banc parisien font la différence face au bloc marseillais.'
    }
  },
  {
    id: 'l1_mon_ol',
    league: LEAGUES.l1,
    homeTeam: TEAMS.mon,
    awayTeam: TEAMS.ol,
    matchDateTime: "Aujourd'hui 17:00",
    kickoffTime: '17:00',
    dateCategory: 'TODAY',
    timestamp: Date.now() + 1000 * 60 * 60 * 1.5,
    status: 'SCHEDULED',
    isFeatured: false,
    isUserFavorite: false,
    stats30Home: { sampleSize: 30, wins: 18, draws: 6, losses: 6, winRatePercent: 60.0, drawRatePercent: 20.0, lossRatePercent: 20.0, goalsScored: 60, goalsConceded: 34, avgGoalsScored: 2.00, avgGoalsConceded: 1.13, over05Percent: 93.3, over15Percent: 83.3, over25Percent: 66.7, over35Percent: 43.3, bttsPercent: 60.0, cleanSheetPercent: 33.3, failedToScorePercent: 10.0, firstGoalScoredPercent: 63.3, firstGoalConcededPercent: 36.7, homeOrAwayWinRate: 66.7 },
    stats30Away: { sampleSize: 30, wins: 16, draws: 6, losses: 8, winRatePercent: 53.3, drawRatePercent: 20.0, lossRatePercent: 26.7, goalsScored: 54, goalsConceded: 38, avgGoalsScored: 1.80, avgGoalsConceded: 1.27, over05Percent: 93.3, over15Percent: 83.3, over25Percent: 63.3, over35Percent: 40.0, bttsPercent: 63.3, cleanSheetPercent: 26.7, failedToScorePercent: 13.3, firstGoalScoredPercent: 60.0, firstGoalConcededPercent: 40.0, homeOrAwayWinRate: 46.7 },
    formHome: { last5: [], last10: [], last15: [], last30: [] },
    formAway: { last5: [], last10: [], last15: [], last30: [] },
    h2h: { totalMatches: 26, teamAWins: 11, draws: 4, teamBWins: 11, teamAGoals: 42, teamBGoals: 44, over25Percent: 69.2, bttsPercent: 61.5, cleanSheetAPercent: 23.1, cleanSheetBPercent: 23.1, recentClashes: [] },
    halfTimeStats: { avgGoalsFirstHalf: 1.30, over05HtPercent: 80.0, over15HtPercent: 46.7, score00Percent: 20.0, score10Percent: 26.7, score01Percent: 26.7, score11Percent: 16.7, score20Percent: 6.7, score02Percent: 3.3, mostProbableScore: '1 - 1', htConfidenceScore: 80 },
    frequentScores: { overallTopScores: [{ score: '2-1', count: 6, sampleSize: 30, percentage: 20.0 }, { score: '2-2', count: 4, sampleSize: 30, percentage: 13.3 }], homeOnlyScores: [], awayOnlyScores: [], h2hTopScores: [], halfTimeTopScores: [] },
    homePlayers: [],
    awayPlayers: [],
    homeAbsences: [],
    awayAbsences: [],
    odds: [{ market: '1X2', selection: 'Monaco', currentOdds: 2.10, previousOdds: 2.15, variationPercent: -2.3, bookmaker: 'Betclic' }],
    valueBets: [],
    synthesis: {
      mainPredictionTitle: 'Les Deux Équipes Marquent (BTTS)',
      mainPredictionMarket: 'BTTS Oui',
      mainPredictionOdds: 1.62,
      overallConfidenceScore: 85,
      secondaryPrediction: 'Over 2.5 Buts',
      secondaryPredictionOdds: 1.68,
      probableHalfTimeScore: '1 - 1',
      probableFullTimeScore: '2 - 2',
      formScoreA: 79,
      formScoreB: 75,
      attackScoreA: 84,
      attackScoreB: 81,
      defenseScoreA: 70,
      defenseScoreB: 68,
      halfTimeIndex: 78,
      aiAnalyticalSummary: 'Deux des équipes les plus prolifiques de Ligue 1. Probabilité de buts des deux côtés très élevée.'
    }
  },

  // ==========================================
  // 4. PREMIER LEAGUE (ANGLETERRE 🏴󠁧󠁢󠁥󠁮󠁧󠁿)
  // ==========================================
  {
    id: 'pl_liv_ars',
    league: LEAGUES.pl,
    homeTeam: TEAMS.liv,
    awayTeam: TEAMS.ars,
    matchDateTime: 'En Direct',
    kickoffTime: '17:30',
    dateCategory: 'TODAY',
    timestamp: Date.now() - 1000 * 60 * 34,
    status: 'LIVE',
    isFeatured: true,
    isUserFavorite: true,
    liveState: {
      minute: 34,
      period: '1ère MT',
      homeScore: 1,
      awayScore: 0,
      possessionHome: 53,
      possessionAway: 47,
      shotsHome: 7,
      shotsAway: 4,
      shotsOnTargetHome: 3,
      shotsOnTargetAway: 1,
      cornersHome: 4,
      cornersAway: 2,
      foulsHome: 5,
      foulsAway: 6,
      xGHome: 0.95,
      xGAway: 0.42,
      dangerousAttacksHome: 28,
      dangerousAttacksAway: 19,
      momentumListHome: [50, 60, 65, 75, 70],
      events: [
        { minute: 19, type: 'GOAL', teamId: 'liv', teamName: 'Liverpool', playerPrimary: 'Mohamed Salah', playerSecondary: 'Trent Alexander-Arnold', description: 'Longue ouverture millimétrée et frappe sous la barre.' }
      ]
    },
    stats30Home: { sampleSize: 30, wins: 23, draws: 4, losses: 3, winRatePercent: 76.7, drawRatePercent: 13.3, lossRatePercent: 10.0, goalsScored: 76, goalsConceded: 24, avgGoalsScored: 2.53, avgGoalsConceded: 0.80, over05Percent: 96.7, over15Percent: 90.0, over25Percent: 70.0, over35Percent: 43.3, bttsPercent: 53.3, cleanSheetPercent: 46.7, failedToScorePercent: 3.3, firstGoalScoredPercent: 80.0, firstGoalConcededPercent: 20.0, homeOrAwayWinRate: 83.3 },
    stats30Away: { sampleSize: 30, wins: 21, draws: 6, losses: 3, winRatePercent: 70.0, drawRatePercent: 20.0, lossRatePercent: 10.0, goalsScored: 65, goalsConceded: 22, avgGoalsScored: 2.17, avgGoalsConceded: 0.73, over05Percent: 96.7, over15Percent: 83.3, over25Percent: 56.7, over35Percent: 33.3, bttsPercent: 46.7, cleanSheetPercent: 50.0, failedToScorePercent: 6.7, firstGoalScoredPercent: 73.3, firstGoalConcededPercent: 26.7, homeOrAwayWinRate: 63.3 },
    formHome: { last5: [], last10: [], last15: [], last30: [] },
    formAway: { last5: [], last10: [], last15: [], last30: [] },
    h2h: { totalMatches: 30, teamAWins: 13, draws: 10, teamBWins: 7, teamAGoals: 58, teamBGoals: 43, over25Percent: 66.7, bttsPercent: 63.3, cleanSheetAPercent: 30.0, cleanSheetBPercent: 16.7, recentClashes: [] },
    halfTimeStats: { avgGoalsFirstHalf: 1.35, over05HtPercent: 86.7, over15HtPercent: 50.0, score00Percent: 13.3, score10Percent: 33.3, score01Percent: 20.0, score11Percent: 23.3, score20Percent: 6.7, score02Percent: 3.3, mostProbableScore: '1 - 0', htConfidenceScore: 87 },
    frequentScores: { overallTopScores: [{ score: '2-1', count: 6, sampleSize: 30, percentage: 20.0 }, { score: '2-2', count: 5, sampleSize: 30, percentage: 16.7 }], homeOnlyScores: [], awayOnlyScores: [], h2hTopScores: [], halfTimeTopScores: [] },
    homePlayers: [
      { id: 'liv_p1', name: 'Mohamed Salah', number: 11, position: 'Ailier Droit', goals: 21, assists: 11, matches: 24, minutesPlayed: 2050, rating: 8.9, isKeyPlayer: true }
    ],
    awayPlayers: [
      { id: 'ars_p1', name: 'Bukayo Saka', number: 7, position: 'Ailier Droit', goals: 12, assists: 13, matches: 23, minutesPlayed: 1910, rating: 8.7, isKeyPlayer: true }
    ],
    homeAbsences: [],
    awayAbsences: [],
    odds: [
      { market: '1X2', selection: 'Liverpool', currentOdds: 2.10, previousOdds: 2.20, variationPercent: -4.5, bookmaker: 'Betclic' },
      { market: '1X2', selection: 'Nul', currentOdds: 3.60, previousOdds: 3.50, variationPercent: +2.8, bookmaker: 'Winamax' },
      { market: '1X2', selection: 'Arsenal', currentOdds: 3.30, previousOdds: 3.20, variationPercent: +3.1, bookmaker: 'Unibet' }
    ],
    valueBets: [
      {
        id: 'vb_pl_1',
        market: 'Liverpool ou Nul & Over 1.5 Buts',
        selection: '1X & Over 1.5',
        currentOdds: 1.68,
        dataEstimatedProbabilityPercent: 72.0,
        impliedProbabilityPercent: 59.5,
        edgeValuePercent: 21.0,
        quality: 'EXCELLENT',
        explanation: 'Liverpool invaincu à Anfield sur les 18 dernières réceptions d\'équipes du Top 6.'
      }
    ],
    synthesis: {
      mainPredictionTitle: 'Liverpool Double Chance (1X) & Over 1.5',
      mainPredictionMarket: '1X & Over 1.5',
      mainPredictionOdds: 1.68,
      overallConfidenceScore: 88,
      secondaryPrediction: 'Mohamed Salah Buteur ou Passeur',
      secondaryPredictionOdds: 1.85,
      probableHalfTimeScore: '1 - 0',
      probableFullTimeScore: '2 - 1',
      formScoreA: 90,
      formScoreB: 86,
      attackScoreA: 93,
      attackScoreB: 88,
      defenseScoreA: 85,
      defenseScoreB: 89,
      halfTimeIndex: 82,
      aiAnalyticalSummary: 'Choc décisif pour le titre de Premier League. L\'intensité d\'Anfield combinée à la forme éclatante de Salah donne l\'avantage tactique aux Reds.'
    }
  },
  {
    id: 'pl_mci_che',
    league: LEAGUES.pl,
    homeTeam: TEAMS.mci,
    awayTeam: TEAMS.che,
    matchDateTime: "Aujourd'hui 18:30",
    kickoffTime: '18:30',
    dateCategory: 'TODAY',
    timestamp: Date.now() + 1000 * 60 * 60 * 3,
    status: 'SCHEDULED',
    isFeatured: true,
    isUserFavorite: false,
    stats30Home: { sampleSize: 30, wins: 20, draws: 6, losses: 4, winRatePercent: 66.7, drawRatePercent: 20.0, lossRatePercent: 13.3, goalsScored: 71, goalsConceded: 31, avgGoalsScored: 2.37, avgGoalsConceded: 1.03, over05Percent: 96.7, over15Percent: 86.7, over25Percent: 63.3, over35Percent: 43.3, bttsPercent: 56.7, cleanSheetPercent: 40.0, failedToScorePercent: 6.7, firstGoalScoredPercent: 73.3, firstGoalConcededPercent: 26.7, homeOrAwayWinRate: 73.3 },
    stats30Away: { sampleSize: 30, wins: 17, draws: 7, losses: 6, winRatePercent: 56.7, drawRatePercent: 23.3, lossRatePercent: 20.0, goalsScored: 61, goalsConceded: 38, avgGoalsScored: 2.03, avgGoalsConceded: 1.27, over05Percent: 93.3, over15Percent: 83.3, over25Percent: 63.3, over35Percent: 40.0, bttsPercent: 60.0, cleanSheetPercent: 33.3, failedToScorePercent: 10.0, firstGoalScoredPercent: 63.3, firstGoalConcededPercent: 36.7, homeOrAwayWinRate: 50.0 },
    formHome: { last5: [], last10: [], last15: [], last30: [] },
    formAway: { last5: [], last10: [], last15: [], last30: [] },
    h2h: { totalMatches: 28, teamAWins: 16, draws: 6, teamBWins: 6, teamAGoals: 48, teamBGoals: 25, over25Percent: 57.1, bttsPercent: 46.4, cleanSheetAPercent: 42.9, cleanSheetBPercent: 21.4, recentClashes: [] },
    halfTimeStats: { avgGoalsFirstHalf: 1.30, over05HtPercent: 83.3, over15HtPercent: 46.7, score00Percent: 16.7, score10Percent: 33.3, score01Percent: 20.0, score11Percent: 16.7, score20Percent: 10.0, score02Percent: 3.3, mostProbableScore: '1 - 0', htConfidenceScore: 84 },
    frequentScores: { overallTopScores: [{ score: '2-1', count: 6, sampleSize: 30, percentage: 20.0 }, { score: '3-1', count: 4, sampleSize: 30, percentage: 13.3 }], homeOnlyScores: [], awayOnlyScores: [], h2hTopScores: [], halfTimeTopScores: [] },
    homePlayers: [
      { id: 'mci_p1', name: 'Erling Haaland', number: 9, position: 'Attaquant', goals: 23, assists: 3, matches: 23, minutesPlayed: 1980, rating: 8.8, isKeyPlayer: true }
    ],
    awayPlayers: [
      { id: 'che_p1', name: 'Cole Palmer', number: 20, position: 'Milieu Offensif', goals: 15, assists: 10, matches: 22, minutesPlayed: 1880, rating: 8.7, isKeyPlayer: true }
    ],
    homeAbsences: [
      { playerId: 'mci_abs1', playerName: 'Rodri', teamId: 'mci', reason: 'Blessure Ligament', expectedReturn: 'Avril', importance: 'CRITIQUE', tacticalImpactDescription: 'Vulnérabilité accrue sur les contre-attaques adverses.' }
    ],
    awayAbsences: [],
    odds: [
      { market: '1X2', selection: 'Man City', currentOdds: 1.68, previousOdds: 1.72, variationPercent: -2.3, bookmaker: 'Betclic' },
      { market: '1X2', selection: 'Nul', currentOdds: 4.20, previousOdds: 4.10, variationPercent: +2.4, bookmaker: 'Winamax' },
      { market: '1X2', selection: 'Chelsea', currentOdds: 4.80, previousOdds: 4.60, variationPercent: +4.3, bookmaker: 'Unibet' }
    ],
    valueBets: [
      {
        id: 'vb_pl_2',
        market: 'Les Deux Équipes Marquent & Over 2.5',
        selection: 'BTTS & Over 2.5',
        currentOdds: 1.88,
        dataEstimatedProbabilityPercent: 64.0,
        impliedProbabilityPercent: 53.2,
        edgeValuePercent: 20.3,
        quality: 'EXCELLENT',
        explanation: 'En l\'absence de Rodri, City concède 1.45 but par match tout en conservant une force de frappe offensive intacte.'
      }
    ],
    synthesis: {
      mainPredictionTitle: 'Victoire Man City & Plus de 2.5 Buts',
      mainPredictionMarket: 'Man City & Over 2.5',
      mainPredictionOdds: 2.10,
      overallConfidenceScore: 84,
      secondaryPrediction: 'Erling Haaland Buteur',
      secondaryPredictionOdds: 1.60,
      probableHalfTimeScore: '1 - 1',
      probableFullTimeScore: '3 - 1',
      formScoreA: 82,
      formScoreB: 78,
      attackScoreA: 94,
      attackScoreB: 85,
      defenseScoreA: 76,
      defenseScoreB: 71,
      halfTimeIndex: 79,
      aiAnalyticalSummary: 'Match très ouvert à l\'Etihad. Chelsea dispose d\'atouts offensifs pour bousculer City, mais les hommes de Guardiola restent redoutables dans les 30 derniers mètres.'
    }
  },
  {
    id: 'pl_bha_whu',
    league: LEAGUES.pl,
    homeTeam: TEAMS.bha,
    awayTeam: TEAMS.whu,
    matchDateTime: 'Terminé',
    kickoffTime: '15:00',
    dateCategory: 'YESTERDAY',
    finalScore: '2 - 2',
    timestamp: Date.now() - 1000 * 60 * 60 * 27,
    status: 'FINISHED',
    isFeatured: false,
    isUserFavorite: false,
    stats30Home: { sampleSize: 30, wins: 14, draws: 9, losses: 7, winRatePercent: 46.7, drawRatePercent: 30.0, lossRatePercent: 23.3, goalsScored: 52, goalsConceded: 42, avgGoalsScored: 1.73, avgGoalsConceded: 1.40, over05Percent: 93.3, over15Percent: 83.3, over25Percent: 63.3, over35Percent: 40.0, bttsPercent: 66.7, cleanSheetPercent: 23.3, failedToScorePercent: 10.0, firstGoalScoredPercent: 53.3, firstGoalConcededPercent: 46.7, homeOrAwayWinRate: 53.3 },
    stats30Away: { sampleSize: 30, wins: 12, draws: 8, losses: 10, winRatePercent: 40.0, drawRatePercent: 26.7, lossRatePercent: 33.3, goalsScored: 45, goalsConceded: 48, avgGoalsScored: 1.50, avgGoalsConceded: 1.60, over05Percent: 93.3, over15Percent: 80.0, over25Percent: 60.0, over35Percent: 36.7, bttsPercent: 63.3, cleanSheetPercent: 20.0, failedToScorePercent: 16.7, firstGoalScoredPercent: 46.7, firstGoalConcededPercent: 53.3, homeOrAwayWinRate: 33.3 },
    formHome: { last5: [], last10: [], last15: [], last30: [] },
    formAway: { last5: [], last10: [], last15: [], last30: [] },
    h2h: { totalMatches: 22, teamAWins: 8, draws: 8, teamBWins: 6, teamAGoals: 36, teamBGoals: 31, over25Percent: 63.6, bttsPercent: 68.2, cleanSheetAPercent: 22.7, cleanSheetBPercent: 18.2, recentClashes: [] },
    halfTimeStats: { avgGoalsFirstHalf: 1.25, over05HtPercent: 80.0, over15HtPercent: 45.0, score00Percent: 20.0, score10Percent: 25.0, score01Percent: 25.0, score11Percent: 20.0, score20Percent: 5.0, score02Percent: 5.0, mostProbableScore: '1 - 1', htConfidenceScore: 82 },
    frequentScores: { overallTopScores: [{ score: '2-2', count: 5, sampleSize: 30, percentage: 16.7 }], homeOnlyScores: [], awayOnlyScores: [], h2hTopScores: [], halfTimeTopScores: [] },
    homePlayers: [],
    awayPlayers: [],
    homeAbsences: [],
    awayAbsences: [],
    odds: [{ market: '1X2', selection: 'Brighton', currentOdds: 1.90, previousOdds: 1.95, variationPercent: -2.5, bookmaker: 'Betclic' }],
    valueBets: [],
    synthesis: {
      mainPredictionTitle: 'Les 2 Équipes Marquent (BTTS)',
      mainPredictionMarket: 'BTTS',
      mainPredictionOdds: 1.60,
      overallConfidenceScore: 86,
      secondaryPrediction: 'Over 2.5 Buts',
      secondaryPredictionOdds: 1.65,
      probableHalfTimeScore: '1 - 1',
      probableFullTimeScore: '2 - 2',
      formScoreA: 72,
      formScoreB: 68,
      attackScoreA: 78,
      attackScoreB: 74,
      defenseScoreA: 64,
      defenseScoreB: 60,
      halfTimeIndex: 75,
      aiAnalyticalSummary: 'Partage des points animé avec deux défenses friables.'
    }
  }
];

export const STANDINGS: Record<string, LeagueStandingItem[]> = {
  seriea: [
    { position: 1, team: TEAMS.nap, played: 25, won: 18, drawn: 4, lost: 3, goalsFor: 51, goalsAgainst: 18, goalDifference: 33, points: 58, formLetters: ['V', 'V', 'N', 'V', 'V'], zone: 'UCL' },
    { position: 2, team: TEAMS.int, played: 25, won: 17, drawn: 5, lost: 3, goalsFor: 59, goalsAgainst: 22, goalDifference: 37, points: 56, formLetters: ['V', 'V', 'V', 'V', 'N'], zone: 'UCL' },
    { position: 3, team: TEAMS.ata, played: 25, won: 16, drawn: 4, lost: 5, goalsFor: 57, goalsAgainst: 26, goalDifference: 31, points: 52, formLetters: ['V', 'D', 'V', 'V', 'V'], zone: 'UCL' },
    { position: 4, team: TEAMS.juv, played: 25, won: 13, drawn: 11, lost: 1, goalsFor: 44, goalsAgainst: 18, goalDifference: 26, points: 50, formLetters: ['V', 'N', 'N', 'V', 'N'], zone: 'UCL' },
    { position: 5, team: TEAMS.laz, played: 25, won: 15, drawn: 3, lost: 7, goalsFor: 46, goalsAgainst: 31, goalDifference: 15, points: 48, formLetters: ['D', 'V', 'V', 'D', 'V'], zone: 'UEL' },
    { position: 6, team: TEAMS.fio, played: 25, won: 13, drawn: 6, lost: 6, goalsFor: 43, goalsAgainst: 26, goalDifference: 17, points: 45, formLetters: ['D', 'V', 'N', 'V', 'V'], zone: 'UECL' },
    { position: 7, team: TEAMS.mil, played: 24, won: 12, drawn: 6, lost: 6, goalsFor: 41, goalsAgainst: 27, goalDifference: 14, points: 42, formLetters: ['V', 'V', 'N', 'V', 'V'] },
    { position: 8, team: TEAMS.bol, played: 24, won: 10, drawn: 11, lost: 3, goalsFor: 37, goalsAgainst: 26, goalDifference: 11, points: 41, formLetters: ['V', 'N', 'V', 'N', 'D'] }
  ],
  liga: [
    { position: 1, team: TEAMS.rma, played: 24, won: 18, drawn: 4, lost: 2, goalsFor: 56, goalsAgainst: 20, goalDifference: 36, points: 58, formLetters: ['V', 'V', 'V', 'N', 'V'], zone: 'UCL' },
    { position: 2, team: TEAMS.bar, played: 24, won: 18, drawn: 3, lost: 3, goalsFor: 64, goalsAgainst: 25, goalDifference: 39, points: 57, formLetters: ['V', 'V', 'D', 'V', 'V'], zone: 'UCL' },
    { position: 3, team: TEAMS.atm, played: 24, won: 16, drawn: 6, lost: 2, goalsFor: 45, goalsAgainst: 16, goalDifference: 29, points: 54, formLetters: ['V', 'N', 'V', 'V', 'V'], zone: 'UCL' },
    { position: 4, team: TEAMS.ath, played: 24, won: 13, drawn: 7, lost: 4, goalsFor: 40, goalsAgainst: 22, goalDifference: 18, points: 46, formLetters: ['V', 'N', 'V', 'N', 'V'], zone: 'UCL' },
    { position: 5, team: TEAMS.vil, played: 24, won: 13, drawn: 5, lost: 6, goalsFor: 47, goalsAgainst: 36, goalDifference: 11, points: 44, formLetters: ['V', 'D', 'V', 'V', 'N'], zone: 'UEL' },
    { position: 6, team: TEAMS.rso, played: 24, won: 11, drawn: 5, lost: 8, goalsFor: 29, goalsAgainst: 22, goalDifference: 7, points: 38, formLetters: ['D', 'V', 'N', 'V', 'D'], zone: 'UECL' },
    { position: 7, team: TEAMS.val, played: 24, won: 8, drawn: 6, lost: 10, goalsFor: 28, goalsAgainst: 35, goalDifference: -7, points: 30, formLetters: ['D', 'V', 'D', 'N', 'V'] },
    { position: 8, team: TEAMS.sev, played: 24, won: 8, drawn: 5, lost: 11, goalsFor: 30, goalsAgainst: 37, goalDifference: -7, points: 29, formLetters: ['D', 'D', 'V', 'N', 'D'] }
  ],
  l1: [
    { position: 1, team: TEAMS.psg, played: 22, won: 17, drawn: 4, lost: 1, goalsFor: 58, goalsAgainst: 19, goalDifference: 39, points: 55, formLetters: ['V', 'V', 'N', 'V', 'V'], zone: 'UCL' },
    { position: 2, team: TEAMS.om, played: 22, won: 14, drawn: 4, lost: 4, goalsFor: 46, goalsAgainst: 25, goalDifference: 21, points: 46, formLetters: ['V', 'N', 'V', 'D', 'V'], zone: 'UCL' },
    { position: 3, team: TEAMS.mon, played: 22, won: 13, drawn: 4, lost: 5, goalsFor: 41, goalsAgainst: 24, goalDifference: 17, points: 43, formLetters: ['D', 'V', 'V', 'N', 'V'], zone: 'UCL' },
    { position: 4, team: TEAMS.los, played: 22, won: 12, drawn: 6, lost: 4, goalsFor: 38, goalsAgainst: 21, goalDifference: 17, points: 42, formLetters: ['V', 'N', 'V', 'V', 'D'], zone: 'UCL' },
    { position: 5, team: TEAMS.ol, played: 22, won: 11, drawn: 6, lost: 5, goalsFor: 39, goalsAgainst: 27, goalDifference: 12, points: 39, formLetters: ['V', 'V', 'D', 'V', 'N'], zone: 'UEL' },
    { position: 6, team: TEAMS.nic, played: 22, won: 10, drawn: 7, lost: 5, goalsFor: 39, goalsAgainst: 26, goalDifference: 13, points: 37, formLetters: ['V', 'N', 'V', 'D', 'V'], zone: 'UECL' },
    { position: 7, team: TEAMS.rcl, played: 22, won: 9, drawn: 8, lost: 5, goalsFor: 28, goalsAgainst: 20, goalDifference: 8, points: 35, formLetters: ['N', 'D', 'V', 'V', 'N'] },
    { position: 8, team: TEAMS.ren, played: 22, won: 8, drawn: 4, lost: 10, goalsFor: 31, goalsAgainst: 32, goalDifference: -1, points: 28, formLetters: ['D', 'D', 'V', 'D', 'N'] }
  ],
  pl: [
    { position: 1, team: TEAMS.liv, played: 25, won: 18, drawn: 4, lost: 3, goalsFor: 57, goalsAgainst: 22, goalDifference: 35, points: 58, formLetters: ['V', 'N', 'V', 'V', 'V'], zone: 'UCL' },
    { position: 2, team: TEAMS.ars, played: 25, won: 16, drawn: 6, lost: 3, goalsFor: 51, goalsAgainst: 21, goalDifference: 30, points: 54, formLetters: ['V', 'N', 'V', 'V', 'N'], zone: 'UCL' },
    { position: 3, team: TEAMS.mci, played: 25, won: 15, drawn: 5, lost: 5, goalsFor: 54, goalsAgainst: 28, goalDifference: 26, points: 50, formLetters: ['V', 'N', 'D', 'V', 'V'], zone: 'UCL' },
    { position: 4, team: TEAMS.che, played: 25, won: 13, drawn: 6, lost: 6, goalsFor: 49, goalsAgainst: 33, goalDifference: 16, points: 45, formLetters: ['N', 'V', 'V', 'D', 'V'], zone: 'UCL' },
    { position: 5, team: TEAMS.new, played: 25, won: 13, drawn: 5, lost: 7, goalsFor: 44, goalsAgainst: 31, goalDifference: 13, points: 44, formLetters: ['V', 'V', 'D', 'V', 'N'], zone: 'UEL' },
    { position: 6, team: TEAMS.avl, played: 25, won: 12, drawn: 6, lost: 7, goalsFor: 40, goalsAgainst: 35, goalDifference: 5, points: 42, formLetters: ['D', 'V', 'N', 'D', 'V'], zone: 'UECL' },
    { position: 7, team: TEAMS.bha, played: 25, won: 10, drawn: 8, lost: 7, goalsFor: 42, goalsAgainst: 38, goalDifference: 4, points: 38, formLetters: ['N', 'V', 'D', 'V', 'N'] },
    { position: 8, team: TEAMS.tot, played: 25, won: 10, drawn: 4, lost: 11, goalsFor: 47, goalsAgainst: 40, goalDifference: 7, points: 34, formLetters: ['D', 'D', 'V', 'D', 'V'] }
  ]
};

export const PREDICTION_HISTORY: PredictionHistoryItem[] = [
  { id: 'h_1', date: '18 Fév 2026', matchTitle: 'Real Madrid vs Sevilla FC', leagueName: 'LaLiga', tip: 'Real Madrid & Over 1.5 Buts', odds: 1.55, finalScore: '3 - 0', isWon: true, profitUnits: 0.55 },
  { id: 'h_2', date: '17 Fév 2026', matchTitle: 'Man City vs Newcastle', leagueName: 'Premier League', tip: 'Les 2 Équipes Marquent (BTTS)', odds: 1.68, finalScore: '3 - 1', isWon: true, profitUnits: 0.68 },
  { id: 'h_3', date: '15 Fév 2026', matchTitle: 'PSG vs AS Monaco', leagueName: 'Ligue 1', tip: 'Victoire PSG & Over 2.5 Buts', odds: 1.90, finalScore: '3 - 1', isWon: true, profitUnits: 0.90 },
  { id: 'h_4', date: '14 Fév 2026', matchTitle: 'Inter Milan vs Juventus', leagueName: 'Serie A', tip: 'Moins de 2.5 Buts (Under 2.5)', odds: 1.62, finalScore: '1 - 0', isWon: true, profitUnits: 0.62 },
  { id: 'h_5', date: '12 Fév 2026', matchTitle: 'AC Milan vs Atalanta', leagueName: 'Serie A', tip: 'Les 2 Équipes Marquent', odds: 1.75, finalScore: '2 - 1', isWon: true, profitUnits: 0.75 }
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'plan_7d',
    durationDays: 7,
    durationTitle: 'Pass 7 Jours',
    prices: { EUR: 4.99, USD: 5.49, GBP: 4.29, CDF: 14000, ZAR: 99, NGN: 7500, XOF: 3200, XAF: 3200 },
    tag: 'DÉCOUVERTE',
    isPopular: false,
    discountPercent: 0
  },
  {
    id: 'plan_1m',
    durationDays: 30,
    durationTitle: 'Pass 1 Mois',
    prices: { EUR: 14.99, USD: 15.99, GBP: 12.99, CDF: 42000, ZAR: 299, NGN: 22000, XOF: 9900, XAF: 9900 },
    tag: 'STANDARD',
    isPopular: false,
    discountPercent: 15
  },
  {
    id: 'plan_3m',
    durationDays: 90,
    durationTitle: 'Pass 3 Mois (VIP PRO)',
    prices: { EUR: 34.99, USD: 37.99, GBP: 29.99, CDF: 98000, ZAR: 699, NGN: 52000, XOF: 22900, XAF: 22900 },
    tag: 'LE PLUS CHOISI',
    isPopular: true,
    discountPercent: 35
  },
  {
    id: 'plan_6m',
    durationDays: 180,
    durationTitle: 'Pass 6 Mois',
    prices: { EUR: 59.99, USD: 64.99, GBP: 52.99, CDF: 168000, ZAR: 1199, NGN: 89000, XOF: 39500, XAF: 39500 },
    tag: 'ÉCONOMIQUE',
    isPopular: false,
    discountPercent: 45
  },
  {
    id: 'plan_1y',
    durationDays: 365,
    durationTitle: 'Pass 1 An VIP Élite',
    prices: { EUR: 99.99, USD: 109.99, GBP: 87.99, CDF: 280000, ZAR: 1999, NGN: 149000, XOF: 65000, XAF: 65000 },
    tag: 'MAXIMUM VALUE',
    isPopular: false,
    discountPercent: 60
  }
];
