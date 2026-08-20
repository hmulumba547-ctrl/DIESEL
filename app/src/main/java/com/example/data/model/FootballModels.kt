package com.example.data.model

enum class MatchStatus {
    LIVE,
    SCHEDULED,
    FINISHED,
    POSTPONED
}

enum class MatchResult {
    WIN,
    DRAW,
    LOSS
}

data class Team(
    val id: String,
    val name: String,
    val shortName: String,
    val code: String,
    val logoColor: Long, // Color for vector crest
    val country: String,
    val stadium: String = "",
    val manager: String = ""
)

data class League(
    val id: String,
    val name: String,
    val country: String,
    val countryFlag: String,
    val logoColor: Long,
    val season: String = "2025/2026",
    val priority: Int = 1
)

data class PastMatchResult(
    val opponentName: String,
    val isHome: Boolean,
    val goalsScored: Int,
    val goalsConceded: Int,
    val result: MatchResult,
    val date: String,
    val competition: String,
    val halfTimeHomeGoals: Int = 0,
    val halfTimeAwayGoals: Int = 0
)

data class Stats30(
    val matchesAnalyzed: Int = 30,
    val wins: Int,
    val draws: Int,
    val losses: Int,
    val winRatePercent: Double,
    val goalsScored: Int,
    val goalsConceded: Int,
    val avgGoalsScored: Double,
    val avgGoalsConceded: Double,
    val over05Percent: Double,
    val over15Percent: Double,
    val over25Percent: Double,
    val over35Percent: Double,
    val under15Percent: Double,
    val under25Percent: Double,
    val under35Percent: Double,
    val bttsPercent: Double,
    val cleanSheetsCount: Int,
    val cleanSheetPercent: Double,
    val failedToScoreCount: Int,
    val failedToScorePercent: Double,
    val firstGoalScoredPercent: Double,
    val firstGoalConcededPercent: Double,
    val homeStats: FormSliceStats? = null,
    val awayStats: FormSliceStats? = null
)

data class FormSliceStats(
    val played: Int,
    val wins: Int,
    val draws: Int,
    val losses: Int,
    val winRate: Double,
    val avgScored: Double,
    val avgConceded: Double
)

data class FormBreakdown(
    val last5: List<PastMatchResult>,
    val last10: List<PastMatchResult>,
    val last15: List<PastMatchResult>,
    val last30: List<PastMatchResult>,
    val formScore: Int // 0 to 100
)

data class H2HStats(
    val totalMatches: Int,
    val teamAWins: Int,
    val draws: Int,
    val teamBWins: Int,
    val teamAGoals: Int,
    val teamBGoals: Int,
    val over15Percent: Double,
    val over25Percent: Double,
    val bttsPercent: Double,
    val cleanSheetsA: Int,
    val cleanSheetsB: Int,
    val recentClashes: List<H2HClash>
)

data class H2HClash(
    val date: String,
    val competition: String,
    val homeTeamId: String,
    val awayTeamId: String,
    val homeScore: Int,
    val awayScore: Int,
    val htScore: String
)

data class HalfTimeAnalysis(
    val mostProbableScore: String,
    val score00Percent: Double,
    val score10Percent: Double,
    val score01Percent: Double,
    val score11Percent: Double,
    val score20Percent: Double,
    val score02Percent: Double,
    val avgGoalsFirstHalf: Double,
    val over05HtPercent: Double,
    val teamScoringFirstHalf: String,
    val teamConcedingFirstHalf: String,
    val htConfidenceScore: Int // 0 to 100
)

data class ScorePercentage(
    val score: String,
    val percentage: Double,
    val count: Int,
    val sampleSize: Int
)

data class FrequentScoresAnalysis(
    val overallTopScores: List<ScorePercentage>,
    val homeOnlyScores: List<ScorePercentage>,
    val awayOnlyScores: List<ScorePercentage>,
    val h2hScores: List<ScorePercentage>,
    val recentScores: List<ScorePercentage>,
    val halfTimeScores: List<ScorePercentage>
)

data class Player(
    val id: String,
    val name: String,
    val teamId: String,
    val position: String, // GK, DEF, MID, FWD
    val number: Int,
    val matches: Int,
    val minutesPlayed: Int,
    val goals: Int,
    val assists: Int,
    val yellowCards: Int,
    val redCards: Int,
    val rating: Double,
    val isKeyPlayer: Boolean = false,
    val formDescription: String = "Bonne"
)

data class Absence(
    val id: String,
    val playerName: String,
    val teamId: String,
    val position: String,
    val reason: String, // "Blessure aux ischio-jambiers", "Suspension cartons"
    val importance: String, // "Crucial", "Majeur", "Rotation"
    val isInjured: Boolean,
    val expectedReturn: String,
    val tacticalImpactDescription: String
)

data class LeagueStandingItem(
    val position: Int,
    val team: Team,
    val played: Int,
    val won: Int,
    val drawn: Int,
    val lost: Int,
    val goalsFor: Int,
    val goalsAgainst: Int,
    val goalDifference: Int,
    val points: Int,
    val form: List<MatchResult>
)

data class OddsItem(
    val marketName: String,
    val selection: String,
    val currentOdds: Double,
    val previousOdds: Double,
    val variationPercent: Double,
    val bookmakerName: String = "BetReference",
    val estimatedTrueProbability: Double = 0.0,
    val valuePercent: Double = 0.0
)

enum class ValueQuality {
    POSITIVE_STRONG,
    POSITIVE_MODERATE,
    LOW_VALUE,
    NEGATIVE_VALUE
}

data class ValueBetItem(
    val market: String,
    val selection: String,
    val currentOdds: Double,
    val impliedProbabilityPercent: Double,
    val dataEstimatedProbabilityPercent: Double,
    val edgeValuePercent: Double,
    val quality: ValueQuality,
    val explanation: String
)

data class DieselSynthesis(
    val dominantTeamName: String,
    val advantageSummary: String,
    val formScoreA: Int,
    val formScoreB: Int,
    val attackScoreA: Int,
    val attackScoreB: Int,
    val defenseScoreA: Int,
    val defenseScoreB: Int,
    val halfTimeIndex: Int,
    val overallConfidenceScore: Int, // 0 to 100
    val mainPredictionTitle: String,
    val mainPredictionMarket: String,
    val mainPredictionOdds: Double,
    val probableHalfTimeScore: String,
    val probableFullTimeScore: String,
    val aiAnalyticalSummary: String,
    val disclaimer: String = "Analyse quantitative et statistique — aucune garantie de résultat. Jouez de manière responsable."
)

data class LiveEvent(
    val minute: Int,
    val extraMinute: Int? = null,
    val type: LiveEventType,
    val teamId: String,
    val teamName: String,
    val playerPrimary: String,
    val playerSecondary: String? = null,
    val description: String
)

enum class LiveEventType {
    GOAL,
    PENALTY_GOAL,
    YELLOW_CARD,
    RED_CARD,
    SUBSTITUTION,
    VAR_DECISION,
    DANGEROUS_ATTACK,
    CORNER,
    PERIOD_START,
    PERIOD_END
}

data class LiveMatchState(
    val minute: Int,
    val period: String, // "1ère MT", "MT", "2ème MT", "Terminé"
    val homeScore: Int,
    val awayScore: Int,
    val possessionHome: Int,
    val possessionAway: Int,
    val shotsHome: Int,
    val shotsAway: Int,
    val shotsOnTargetHome: Int,
    val shotsOnTargetAway: Int,
    val cornersHome: Int,
    val cornersAway: Int,
    val foulsHome: Int,
    val foulsAway: Int,
    val offsidesHome: Int,
    val offsidesAway: Int,
    val dangerousAttacksHome: Int,
    val dangerousAttacksAway: Int,
    val xGHome: Double,
    val xGAway: Double,
    val momentumListHome: List<Int>, // last 10 ticks -100 to 100
    val events: List<LiveEvent>
)

data class FootballMatch(
    val id: String,
    val league: League,
    val homeTeam: Team,
    val awayTeam: Team,
    val matchDateTime: String,
    val timestampMillis: Long,
    val status: MatchStatus,
    val homeScore: Int? = null,
    val awayScore: Int? = null,
    val stats30Home: Stats30,
    val stats30Away: Stats30,
    val formHome: FormBreakdown,
    val formAway: FormBreakdown,
    val h2h: H2HStats,
    val halfTimeStats: HalfTimeAnalysis,
    val frequentScores: FrequentScoresAnalysis,
    val homePlayers: List<Player>,
    val awayPlayers: List<Player>,
    val homeAbsences: List<Absence>,
    val awayAbsences: List<Absence>,
    val odds: List<OddsItem>,
    val valueBets: List<ValueBetItem>,
    val synthesis: DieselSynthesis,
    val liveState: LiveMatchState? = null,
    val isFeatured: Boolean = false,
    val viewsCount: Int = 1250,
    val isUserFavorite: Boolean = false
)

data class PredictionHistoryItem(
    val id: String,
    val matchTitle: String,
    val leagueName: String,
    val date: String,
    val tip: String,
    val market: String,
    val odds: Double,
    val finalScore: String,
    val isWon: Boolean,
    val confidence: Int,
    val profitUnits: Double // e.g. +0.85 or -1.0
)

data class SubscriptionPlan(
    val id: String,
    val durationTitle: String,
    val durationDays: Int,
    val prices: Map<String, Double>, // "USD" -> 4.99, "EUR" -> 4.99, "CDF" -> 13500, etc.
    val tag: String = "",
    val isPopular: Boolean = false,
    val discountPercent: Int = 0
)

data class UserProfile(
    val id: String,
    val displayName: String,
    val email: String,
    val country: String,
    val languageCode: String, // "fr", "en", "es", "pt", "ar"
    val currencyCode: String, // "USD", "EUR", "GBP", "CDF", "ZAR", "NGN", "XOF", "XAF"
    val isPremium: Boolean,
    val premiumExpiryDate: String?,
    val favoriteMatchIds: Set<String>,
    val favoriteTeamIds: Set<String>,
    val pushGoalAlerts: Boolean = true,
    val pushOddsAlerts: Boolean = true,
    val pushAiAlerts: Boolean = true
)
