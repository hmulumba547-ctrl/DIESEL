package com.example.data.repository

import com.example.data.model.*
import com.example.engine.StatisticalEngine

object FootballDataProvider {

    // Leagues
    val LEAGUE_UCL = League(
        id = "ucl",
        name = "UEFA Champions League",
        country = "Europe",
        countryFlag = "🇪🇺",
        logoColor = 0xFF1E3A8A,
        priority = 1
    )
    val LEAGUE_PL = League(
        id = "pl",
        name = "Premier League",
        country = "Angleterre",
        countryFlag = "🇬🇧",
        logoColor = 0xFF4A044E,
        priority = 2
    )
    val LEAGUE_L1 = League(
        id = "l1",
        name = "Ligue 1 McDonald's",
        country = "France",
        countryFlag = "🇫🇷",
        logoColor = 0xFF0284C7,
        priority = 3
    )
    val LEAGUE_LIGA = League(
        id = "liga",
        name = "LaLiga EA Sports",
        country = "Espagne",
        countryFlag = "🇪🇸",
        logoColor = 0xFFDC2626,
        priority = 4
    )
    val LEAGUE_SERIEA = League(
        id = "seriea",
        name = "Serie A",
        country = "Italie",
        countryFlag = "🇮🇹",
        logoColor = 0xFF059669,
        priority = 5
    )
    val LEAGUE_AFCON = League(
        id = "afcon",
        name = "CAN TotalEnergies",
        country = "Afrique",
        countryFlag = "🌍",
        logoColor = 0xFFEA580C,
        priority = 6
    )

    val ALL_LEAGUES = listOf(LEAGUE_UCL, LEAGUE_PL, LEAGUE_L1, LEAGUE_LIGA, LEAGUE_SERIEA, LEAGUE_AFCON)

    // Teams
    val TEAM_PSG = Team("psg", "Paris Saint-Germain", "PSG", "PSG", 0xFF002F6C, "France", "Parc des Princes", "Luis Enrique")
    val TEAM_OM = Team("om", "Olympique de Marseille", "Marseille", "OM", 0xFF009EE0, "France", "Orange Vélodrome", "Roberto De Zerbi")
    val TEAM_RMA = Team("rma", "Real Madrid", "Real Madrid", "RMA", 0xFFFFFFFF, "Espagne", "Santiago Bernabéu", "Carlo Ancelotti")
    val TEAM_MCI = Team("mci", "Manchester City", "Man City", "MCI", 0xFF6CABDD, "Angleterre", "Etihad Stadium", "Pep Guardiola")
    val TEAM_ARS = Team("ars", "Arsenal FC", "Arsenal", "ARS", 0xFFEF0107, "Angleterre", "Emirates Stadium", "Mikel Arteta")
    val TEAM_CHE = Team("che", "Chelsea FC", "Chelsea", "CHE", 0xFF034694, "Angleterre", "Stamford Bridge", "Enzo Maresca")
    val TEAM_BAR = Team("bar", "FC Barcelone", "Barça", "BAR", 0xFFA50044, "Espagne", "Montjuïc", "Hansi Flick")
    val TEAM_ATM = Team("atm", "Atlético de Madrid", "Atlético", "ATM", 0xFFCB3524, "Espagne", "Metropolitano", "Diego Simeone")
    val TEAM_INT = Team("int", "Inter Milan", "Inter", "INT", 0xFF010E80, "Italie", "San Siro", "Simone Inzaghi")
    val TEAM_MIL = Team("mil", "AC Milan", "AC Milan", "MIL", 0xFFFB090B, "Italie", "San Siro", "Paulo Fonseca")
    val TEAM_RDC = Team("rdc", "RD Congo", "Léopards RDC", "RDC", 0xFF0077C8, "RD Congo", "Stade des Martyrs", "Sébastien Desabre")
    val TEAM_CIV = Team("civ", "Côte d'Ivoire", "Éléphants CIV", "CIV", 0xFFFF8200, "Côte d'Ivoire", "Stade Alassane Ouattara", "Emerse Faé")

    fun getStandingsForLeague(leagueId: String): List<LeagueStandingItem> {
        return when (leagueId) {
            "l1" -> listOf(
                LeagueStandingItem(1, TEAM_PSG, 22, 16, 5, 1, 54, 19, 35, 53, listOf(MatchResult.WIN, MatchResult.WIN, MatchResult.WIN, MatchResult.DRAW, MatchResult.WIN)),
                LeagueStandingItem(2, TEAM_OM, 22, 13, 4, 5, 43, 24, 19, 43, listOf(MatchResult.WIN, MatchResult.DRAW, MatchResult.LOSS, MatchResult.WIN, MatchResult.LOSS)),
                LeagueStandingItem(3, Team("asm", "AS Monaco", "Monaco", "ASM", 0xFFE50000, "France"), 22, 13, 3, 6, 40, 23, 17, 42, listOf(MatchResult.WIN, MatchResult.WIN, MatchResult.LOSS, MatchResult.WIN, MatchResult.DRAW)),
                LeagueStandingItem(4, Team("losc", "LOSC Lille", "Lille", "LOSC", 0xFFE01E13, "France"), 22, 11, 8, 3, 36, 19, 17, 41, listOf(MatchResult.DRAW, MatchResult.WIN, MatchResult.WIN, MatchResult.DRAW, MatchResult.WIN)),
                LeagueStandingItem(5, Team("ol", "Olympique Lyonnais", "Lyon", "OL", 0xFF002B7F, "France"), 22, 11, 5, 6, 38, 27, 11, 38, listOf(MatchResult.WIN, MatchResult.LOSS, MatchResult.WIN, MatchResult.DRAW, MatchResult.WIN))
            )
            "pl" -> listOf(
                LeagueStandingItem(1, Team("liv", "Liverpool FC", "Liverpool", "LIV", 0xFFC8102E, "Angleterre"), 23, 17, 4, 2, 51, 18, 33, 55, listOf(MatchResult.WIN, MatchResult.WIN, MatchResult.DRAW, MatchResult.WIN, MatchResult.WIN)),
                LeagueStandingItem(2, TEAM_ARS, 23, 15, 6, 2, 46, 19, 27, 51, listOf(MatchResult.WIN, MatchResult.WIN, MatchResult.WIN, MatchResult.DRAW, MatchResult.WIN)),
                LeagueStandingItem(3, TEAM_MCI, 23, 14, 5, 4, 48, 24, 24, 47, listOf(MatchResult.WIN, MatchResult.LOSS, MatchResult.WIN, MatchResult.DRAW, MatchResult.WIN)),
                LeagueStandingItem(4, TEAM_CHE, 23, 12, 6, 5, 42, 28, 14, 42, listOf(MatchResult.DRAW, MatchResult.WIN, MatchResult.WIN, MatchResult.LOSS, MatchResult.WIN)),
                LeagueStandingItem(5, Team("nfc", "Nottingham Forest", "Forest", "NFO", 0xFFDD0000, "Angleterre"), 23, 12, 5, 6, 33, 25, 8, 41, listOf(MatchResult.WIN, MatchResult.LOSS, MatchResult.WIN, MatchResult.WIN, MatchResult.DRAW))
            )
            else -> listOf(
                LeagueStandingItem(1, TEAM_RMA, 22, 16, 4, 2, 50, 18, 32, 52, listOf(MatchResult.WIN, MatchResult.WIN, MatchResult.WIN, MatchResult.DRAW, MatchResult.WIN)),
                LeagueStandingItem(2, TEAM_BAR, 22, 15, 3, 4, 56, 22, 34, 48, listOf(MatchResult.WIN, MatchResult.LOSS, MatchResult.WIN, MatchResult.WIN, MatchResult.DRAW)),
                LeagueStandingItem(3, TEAM_ATM, 22, 13, 7, 2, 39, 15, 24, 46, listOf(MatchResult.WIN, MatchResult.WIN, MatchResult.DRAW, MatchResult.WIN, MatchResult.WIN))
            )
        }
    }

    fun getAllMatches(): List<FootballMatch> {
        return listOf(
            createPsgVsOmMatch(),
            createRealVsCityMatch(),
            createArsenalVsChelseaMatch(),
            createBarcaVsAtleticoMatch(),
            createInterVsMilanMatch(),
            createRdcVsCivMatch()
        )
    }

    private fun createPsgVsOmMatch(): FootballMatch {
        val statsHome = Stats30(
            matchesAnalyzed = 30,
            wins = 21,
            draws = 5,
            losses = 4,
            winRatePercent = 70.0,
            goalsScored = 68,
            goalsConceded = 27,
            avgGoalsScored = 2.27,
            avgGoalsConceded = 0.90,
            over05Percent = 96.7,
            over15Percent = 83.3,
            over25Percent = 66.7,
            over35Percent = 43.3,
            under15Percent = 16.7,
            under25Percent = 33.3,
            under35Percent = 56.7,
            bttsPercent = 60.0,
            cleanSheetsCount = 12,
            cleanSheetPercent = 40.0,
            failedToScoreCount = 3,
            failedToScorePercent = 10.0,
            firstGoalScoredPercent = 73.3,
            firstGoalConcededPercent = 26.7,
            homeStats = FormSliceStats(15, 12, 2, 1, 80.0, 2.6, 0.73),
            awayStats = FormSliceStats(15, 9, 3, 3, 60.0, 1.93, 1.07)
        )

        val statsAway = Stats30(
            matchesAnalyzed = 30,
            wins = 15,
            draws = 7,
            losses = 8,
            winRatePercent = 50.0,
            goalsScored = 49,
            goalsConceded = 35,
            avgGoalsScored = 1.63,
            avgGoalsConceded = 1.17,
            over05Percent = 93.3,
            over15Percent = 76.7,
            over25Percent = 56.7,
            over35Percent = 30.0,
            under15Percent = 23.3,
            under25Percent = 43.3,
            under35Percent = 70.0,
            bttsPercent = 53.3,
            cleanSheetsCount = 9,
            cleanSheetPercent = 30.0,
            failedToScoreCount = 6,
            failedToScorePercent = 20.0,
            firstGoalScoredPercent = 53.3,
            firstGoalConcededPercent = 46.7,
            homeStats = FormSliceStats(15, 9, 4, 2, 60.0, 1.86, 0.93),
            awayStats = FormSliceStats(15, 6, 3, 6, 40.0, 1.40, 1.40)
        )

        val formHome = FormBreakdown(
            last5 = listOf(
                PastMatchResult("Strasbourg", true, 3, 0, MatchResult.WIN, "15/02", "Ligue 1", 1, 0),
                PastMatchResult("Monaco", false, 2, 1, MatchResult.WIN, "08/02", "Ligue 1", 1, 1),
                PastMatchResult("Brest", true, 4, 1, MatchResult.WIN, "01/02", "Ligue 1", 2, 0),
                PastMatchResult("Rennes", false, 1, 1, MatchResult.DRAW, "25/01", "Ligue 1", 0, 0),
                PastMatchResult("Nantes", true, 2, 0, MatchResult.WIN, "18/01", "Ligue 1", 1, 0)
            ),
            last10 = listOf(
                PastMatchResult("Strasbourg", true, 3, 0, MatchResult.WIN, "15/02", "Ligue 1"),
                PastMatchResult("Monaco", false, 2, 1, MatchResult.WIN, "08/02", "Ligue 1"),
                PastMatchResult("Brest", true, 4, 1, MatchResult.WIN, "01/02", "Ligue 1"),
                PastMatchResult("Rennes", false, 1, 1, MatchResult.DRAW, "25/01", "Ligue 1"),
                PastMatchResult("Nantes", true, 2, 0, MatchResult.WIN, "18/01", "Ligue 1"),
                PastMatchResult("Man City", true, 1, 2, MatchResult.LOSS, "11/01", "UCL"),
                PastMatchResult("Le Havre", false, 3, 0, MatchResult.WIN, "04/01", "Ligue 1"),
                PastMatchResult("Auxerre", true, 3, 1, MatchResult.WIN, "21/12", "Ligue 1"),
                PastMatchResult("Salzburg", false, 3, 0, MatchResult.WIN, "14/12", "UCL"),
                PastMatchResult("Lyon", true, 2, 2, MatchResult.DRAW, "07/12", "Ligue 1")
            ),
            last15 = emptyList(),
            last30 = emptyList(),
            formScore = 88
        )

        val formAway = FormBreakdown(
            last5 = listOf(
                PastMatchResult("Toulouse", true, 2, 1, MatchResult.WIN, "15/02", "Ligue 1", 1, 0),
                PastMatchResult("Angers", false, 1, 1, MatchResult.DRAW, "08/02", "Ligue 1", 0, 1),
                PastMatchResult("Lens", true, 0, 2, MatchResult.LOSS, "01/02", "Ligue 1", 0, 1),
                PastMatchResult("Reims", false, 2, 0, MatchResult.WIN, "25/01", "Ligue 1", 1, 0),
                PastMatchResult("Lille", true, 1, 2, MatchResult.LOSS, "18/01", "Ligue 1", 1, 1)
            ),
            last10 = listOf(
                PastMatchResult("Toulouse", true, 2, 1, MatchResult.WIN, "15/02", "Ligue 1"),
                PastMatchResult("Angers", false, 1, 1, MatchResult.DRAW, "08/02", "Ligue 1"),
                PastMatchResult("Lens", true, 0, 2, MatchResult.LOSS, "01/02", "Ligue 1"),
                PastMatchResult("Reims", false, 2, 0, MatchResult.WIN, "25/01", "Ligue 1"),
                PastMatchResult("Lille", true, 1, 2, MatchResult.LOSS, "18/01", "Ligue 1"),
                PastMatchResult("Montpellier", false, 3, 1, MatchResult.WIN, "11/01", "Ligue 1"),
                PastMatchResult("Brest", true, 1, 1, MatchResult.DRAW, "04/01", "Ligue 1"),
                PastMatchResult("Nice", false, 0, 1, MatchResult.LOSS, "21/12", "Ligue 1"),
                PastMatchResult("Saint-Étienne", true, 4, 0, MatchResult.WIN, "14/12", "Ligue 1"),
                PastMatchResult("Monaco", false, 1, 2, MatchResult.LOSS, "07/12", "Ligue 1")
            ),
            last15 = emptyList(),
            last30 = emptyList(),
            formScore = 58
        )

        val h2h = H2HStats(
            totalMatches = 10,
            teamAWins = 6,
            draws = 2,
            teamBWins = 2,
            teamAGoals = 18,
            teamBGoals = 7,
            over15Percent = 70.0,
            over25Percent = 60.0,
            bttsPercent = 40.0,
            cleanSheetsA = 5,
            cleanSheetsB = 2,
            recentClashes = listOf(
                H2HClash("27/10/2024", "Ligue 1", "om", "psg", 0, 3, "0-2"),
                H2HClash("31/03/2024", "Ligue 1", "om", "psg", 0, 2, "0-0"),
                H2HClash("24/09/2023", "Ligue 1", "psg", "om", 4, 0, "2-0"),
                H2HClash("26/02/2023", "Ligue 1", "om", "psg", 0, 3, "0-2"),
                H2HClash("08/02/2023", "Coupe de France", "om", "psg", 2, 1, "1-1")
            )
        )

        val htAnalysis = HalfTimeAnalysis(
            mostProbableScore = "1-0",
            score00Percent = 23.3,
            score10Percent = 36.7,
            score01Percent = 13.3,
            score11Percent = 16.7,
            score20Percent = 6.7,
            score02Percent = 3.3,
            avgGoalsFirstHalf = 1.23,
            over05HtPercent = 76.7,
            teamScoringFirstHalf = "PSG (70% des matchs)",
            teamConcedingFirstHalf = "Marseille (47% des matchs)",
            htConfidenceScore = 78
        )

        val frequentScores = FrequentScoresAnalysis(
            overallTopScores = listOf(
                ScorePercentage("2-1", 17.5, 5, 30),
                ScorePercentage("2-0", 15.2, 5, 30),
                ScorePercentage("1-0", 14.1, 4, 30),
                ScorePercentage("1-1", 12.8, 4, 30),
                ScorePercentage("3-1", 9.6, 3, 30)
            ),
            homeOnlyScores = listOf(
                ScorePercentage("2-0", 22.0, 3, 15),
                ScorePercentage("3-0", 18.0, 3, 15),
                ScorePercentage("2-1", 16.0, 2, 15)
            ),
            awayOnlyScores = listOf(
                ScorePercentage("1-1", 20.0, 3, 15),
                ScorePercentage("0-1", 15.0, 2, 15),
                ScorePercentage("1-2", 13.0, 2, 15)
            ),
            h2hScores = listOf(
                ScorePercentage("3-0", 30.0, 3, 10),
                ScorePercentage("2-0", 20.0, 2, 10),
                ScorePercentage("1-0", 20.0, 2, 10)
            ),
            recentScores = listOf(
                ScorePercentage("2-1", 25.0, 2, 8),
                ScorePercentage("2-0", 25.0, 2, 8)
            ),
            halfTimeScores = listOf(
                ScorePercentage("1-0", 36.7, 11, 30),
                ScorePercentage("0-0", 23.3, 7, 30),
                ScorePercentage("1-1", 16.7, 5, 30)
            )
        )

        val homePlayers = listOf(
            Player("p1", "Bradley Barcola", "psg", "FWD", 29, 21, 1680, 11, 6, 2, 0, 7.8, true, "Excellente"),
            Player("p2", "Ousmane Dembélé", "psg", "FWD", 10, 20, 1540, 7, 9, 3, 0, 8.1, true, "Très bonne"),
            Player("p3", "Vitinha", "psg", "MID", 17, 22, 1920, 4, 4, 1, 0, 7.6, false, "Constante"),
            Player("p4", "Achraf Hakimi", "psg", "DEF", 2, 21, 1850, 3, 5, 4, 0, 7.9, true, "Excellente"),
            Player("p5", "Gianluigi Donnarumma", "psg", "GK", 1, 20, 1800, 0, 0, 1, 0, 7.4, false, "Bonne")
        )

        val awayPlayers = listOf(
            Player("om1", "Mason Greenwood", "om", "FWD", 10, 21, 1750, 12, 3, 2, 0, 7.7, true, "Excellente"),
            Player("om2", "Adrien Rabiot", "om", "MID", 25, 17, 1420, 3, 4, 4, 0, 7.5, true, "Bonne"),
            Player("om3", "Pierre-Emile Højbjerg", "om", "MID", 23, 22, 1980, 2, 2, 5, 0, 7.3, false, "Régulier"),
            Player("om4", "Leonardo Balerdi", "om", "DEF", 5, 18, 1530, 1, 1, 6, 1, 6.9, false, "Moyenne"),
            Player("om5", "Gerónimo Rulli", "om", "GK", 1, 22, 1980, 0, 0, 2, 0, 7.2, false, "Bonne")
        )

        val homeAbsences = listOf(
            Absence("a1", "Presnel Kimpembe", "psg", "DEF", "Phase de reprise musculaire", "Rotation", true, "Fin Février 2026", "Impact minime"),
            Absence("a2", "Lucas Hernandez", "psg", "DEF", "Réathlétisation genou", "Majeur", true, "Mars 2026", "Légère baisse de couverture axiale")
        )

        val awayAbsences = listOf(
            Absence("a3", "Valentin Carboni", "om", "MID", "Rupture ligaments croisés", "Majeur", true, "Saison terminée", "Moins de créativité entre les lignes")
        )

        val odds = listOf(
            OddsItem("1X2", "Victoire PSG (1)", 1.72, 1.95, -11.8, "BetReference", 66.0, 13.5),
            OddsItem("1X2", "Match Nul (X)", 4.10, 3.80, 7.9, "BetReference", 21.0, -13.9),
            OddsItem("1X2", "Victoire OM (2)", 4.75, 4.20, 13.1, "BetReference", 13.0, -38.2),
            OddsItem("Over/Under 2.5", "Plus de 2.5 Buts", 1.62, 1.75, -7.4, "BetReference", 65.0, 5.3),
            OddsItem("BTTS", "Les deux marquent (OUI)", 1.68, 1.72, -2.3, "BetReference", 60.0, 0.8),
            OddsItem("Double Chance", "PSG ou Nul (1X)", 1.20, 1.25, -4.0, "BetReference", 87.0, 4.4),
            OddsItem("Mi-temps", "PSG mène à la MT", 2.25, 2.45, -8.2, "BetReference", 52.0, 17.0)
        )

        val valueBets = listOf(
            ValueBetItem(
                market = "1X2 (Temps Réglementaire)",
                selection = "Victoire PSG",
                currentOdds = 1.72,
                impliedProbabilityPercent = 58.1,
                dataEstimatedProbabilityPercent = 66.0,
                edgeValuePercent = 13.5,
                quality = ValueQuality.POSITIVE_STRONG,
                explanation = "Sur 30 matchs à domicile, le PSG gagne 80% du temps contre 40% de victoires à l'extérieur pour Marseille. La cote de 1.72 offre un avantage statistique de +13.5% par rapport à la probabilité implicite."
            ),
            ValueBetItem(
                market = "Mi-Temps 1ère Période",
                selection = "PSG mène à la mi-temps",
                currentOdds = 2.25,
                impliedProbabilityPercent = 44.4,
                dataEstimatedProbabilityPercent = 52.0,
                edgeValuePercent = 17.0,
                quality = ValueQuality.POSITIVE_STRONG,
                explanation = "PSG a ouvert le score en 1ère mi-temps dans 70% de ses réceptions de ligue, avec un score HT 1-0 le plus fréquent (36.7%)."
            ),
            ValueBetItem(
                market = "Total Buts",
                selection = "Plus de 2.5 Buts (Over 2.5)",
                currentOdds = 1.62,
                impliedProbabilityPercent = 61.7,
                dataEstimatedProbabilityPercent = 65.0,
                edgeValuePercent = 5.3,
                quality = ValueQuality.POSITIVE_MODERATE,
                explanation = "Le cumul des moyennes donne 3.9 buts potentiels, corroboré par 66.7% d'Over 2.5 sur les 30 derniers matchs du PSG."
            )
        )

        val aiSummary = StatisticalEngine.generateAiSummary(
            "PSG",
            "Marseille",
            statsHome,
            statsAway,
            h2h,
            homeAbsences,
            awayAbsences
        )

        val synthesis = DieselSynthesis(
            dominantTeamName = "Paris Saint-Germain",
            advantageSummary = "Avantage statistique net à domicile et domination H2H",
            formScoreA = 88,
            formScoreB = 58,
            attackScoreA = 86,
            attackScoreB = 64,
            defenseScoreA = 78,
            defenseScoreB = 62,
            halfTimeIndex = 78,
            overallConfidenceScore = 81,
            mainPredictionTitle = "Victoire Paris Saint-Germain",
            mainPredictionMarket = "1X2 (Temps Réglementaire)",
            mainPredictionOdds = 1.72,
            probableHalfTimeScore = "1-0",
            probableFullTimeScore = "2-1",
            aiAnalyticalSummary = aiSummary
        )

        val liveState = LiveMatchState(
            minute = 64,
            period = "2ème MT",
            homeScore = 2,
            awayScore = 1,
            possessionHome = 61,
            possessionAway = 39,
            shotsHome = 14,
            shotsAway = 6,
            shotsOnTargetHome = 7,
            shotsOnTargetAway = 3,
            cornersHome = 6,
            cornersAway = 2,
            foulsHome = 8,
            foulsAway = 13,
            offsidesHome = 2,
            offsidesAway = 1,
            dangerousAttacksHome = 58,
            dangerousAttacksAway = 27,
            xGHome = 2.14,
            xGAway = 0.88,
            momentumListHome = listOf(15, 30, 45, 60, 50, 70, 40, 65, 80, 75),
            events = listOf(
                LiveEvent(19, null, LiveEventType.GOAL, "psg", "PSG", "Bradley Barcola", "Ousmane Dembélé", "But du pied droit après un débordement rapide."),
                LiveEvent(34, null, LiveEventType.YELLOW_CARD, "om", "OM", "Leonardo Balerdi", null, "Tacle en retard au milieu de terrain."),
                LiveEvent(41, null, LiveEventType.GOAL, "psg", "PSG", "Ousmane Dembélé", "Achraf Hakimi", "Frappe croisée du pied gauche poteau rentrant."),
                LiveEvent(53, null, LiveEventType.GOAL, "om", "OM", "Mason Greenwood", "Adrien Rabiot", "Contre-attaque éclair conclue d'un tir puissant sous la barre.")
            )
        )

        return FootballMatch(
            id = "m1_psg_om",
            league = LEAGUE_L1,
            homeTeam = TEAM_PSG,
            awayTeam = TEAM_OM,
            matchDateTime = "Aujourd'hui 20:45",
            timestampMillis = System.currentTimeMillis() - (64 * 60 * 1000),
            status = MatchStatus.LIVE,
            homeScore = 2,
            awayScore = 1,
            stats30Home = statsHome,
            stats30Away = statsAway,
            formHome = formHome,
            formAway = formAway,
            h2h = h2h,
            halfTimeStats = htAnalysis,
            frequentScores = frequentScores,
            homePlayers = homePlayers,
            awayPlayers = awayPlayers,
            homeAbsences = homeAbsences,
            awayAbsences = awayAbsences,
            odds = odds,
            valueBets = valueBets,
            synthesis = synthesis,
            liveState = liveState,
            isFeatured = true,
            viewsCount = 18450,
            isUserFavorite = true
        )
    }

    private fun createRealVsCityMatch(): FootballMatch {
        val statsHome = Stats30(
            matchesAnalyzed = 30,
            wins = 20,
            draws = 6,
            losses = 4,
            winRatePercent = 66.7,
            goalsScored = 64,
            goalsConceded = 29,
            avgGoalsScored = 2.13,
            avgGoalsConceded = 0.97,
            over05Percent = 96.7,
            over15Percent = 86.7,
            over25Percent = 70.0,
            over35Percent = 40.0,
            under15Percent = 13.3,
            under25Percent = 30.0,
            under35Percent = 60.0,
            bttsPercent = 63.3,
            cleanSheetsCount = 11,
            cleanSheetPercent = 36.7,
            failedToScoreCount = 2,
            failedToScorePercent = 6.7,
            firstGoalScoredPercent = 70.0,
            firstGoalConcededPercent = 30.0
        )

        val statsAway = Stats30(
            matchesAnalyzed = 30,
            wins = 19,
            draws = 5,
            losses = 6,
            winRatePercent = 63.3,
            goalsScored = 66,
            goalsConceded = 32,
            avgGoalsScored = 2.20,
            avgGoalsConceded = 1.07,
            over05Percent = 96.7,
            over15Percent = 83.3,
            over25Percent = 66.7,
            over35Percent = 43.3,
            under15Percent = 16.7,
            under25Percent = 33.3,
            under35Percent = 56.7,
            bttsPercent = 60.0,
            cleanSheetsCount = 10,
            cleanSheetPercent = 33.3,
            failedToScoreCount = 3,
            failedToScorePercent = 10.0,
            firstGoalScoredPercent = 66.7,
            firstGoalConcededPercent = 33.3
        )

        val formHome = FormBreakdown(
            last5 = listOf(
                PastMatchResult("Osasuna", true, 4, 0, MatchResult.WIN, "15/02", "LaLiga"),
                PastMatchResult("Sevilla", false, 2, 1, MatchResult.WIN, "09/02", "LaLiga"),
                PastMatchResult("Espanyol", true, 3, 1, MatchResult.WIN, "02/02", "LaLiga"),
                PastMatchResult("Brest", false, 3, 2, MatchResult.WIN, "29/01", "UCL"),
                PastMatchResult("Getafe", false, 1, 1, MatchResult.DRAW, "25/01", "LaLiga")
            ),
            last10 = emptyList(),
            last15 = emptyList(),
            last30 = emptyList(),
            formScore = 84
        )

        val formAway = FormBreakdown(
            last5 = listOf(
                PastMatchResult("Chelsea", true, 3, 1, MatchResult.WIN, "15/02", "PL"),
                PastMatchResult("Newcastle", false, 1, 1, MatchResult.DRAW, "08/02", "PL"),
                PastMatchResult("Everton", true, 2, 0, MatchResult.WIN, "01/02", "PL"),
                PastMatchResult("PSG", false, 2, 1, MatchResult.WIN, "29/01", "UCL"),
                PastMatchResult("Arsenal", false, 1, 2, MatchResult.LOSS, "25/01", "PL")
            ),
            last10 = emptyList(),
            last15 = emptyList(),
            last30 = emptyList(),
            formScore = 76
        )

        val h2h = H2HStats(
            totalMatches = 8,
            teamAWins = 3,
            draws = 3,
            teamBWins = 2,
            teamAGoals = 15,
            teamBGoals = 16,
            over15Percent = 87.5,
            over25Percent = 75.0,
            bttsPercent = 75.0,
            cleanSheetsA = 1,
            cleanSheetsB = 1,
            recentClashes = listOf(
                H2HClash("17/04/2024", "UCL", "mci", "rma", 1, 1, "0-1"),
                H2HClash("09/04/2024", "UCL", "rma", "mci", 3, 3, "2-1"),
                H2HClash("17/05/2023", "UCL", "mci", "rma", 4, 0, "2-0"),
                H2HClash("09/05/2023", "UCL", "rma", "mci", 1, 1, "1-0")
            )
        )

        val htAnalysis = HalfTimeAnalysis(
            mostProbableScore = "1-1",
            score00Percent = 16.7,
            score10Percent = 26.7,
            score01Percent = 23.3,
            score11Percent = 26.7,
            score20Percent = 3.3,
            score02Percent = 3.3,
            avgGoalsFirstHalf = 1.45,
            over05HtPercent = 83.3,
            teamScoringFirstHalf = "Real Madrid (66%)",
            teamConcedingFirstHalf = "Man City (50%)",
            htConfidenceScore = 72
        )

        val frequentScores = FrequentScoresAnalysis(
            overallTopScores = listOf(
                ScorePercentage("2-2", 18.0, 5, 30),
                ScorePercentage("2-1", 16.0, 5, 30),
                ScorePercentage("1-2", 14.0, 4, 30),
                ScorePercentage("3-1", 10.0, 3, 30)
            ),
            homeOnlyScores = listOf(ScorePercentage("2-1", 20.0, 3, 15)),
            awayOnlyScores = listOf(ScorePercentage("1-2", 18.0, 3, 15)),
            h2hScores = listOf(ScorePercentage("3-3", 25.0, 2, 8), ScorePercentage("1-1", 25.0, 2, 8)),
            recentScores = listOf(ScorePercentage("2-1", 25.0, 2, 8)),
            halfTimeScores = listOf(ScorePercentage("1-1", 26.7, 8, 30), ScorePercentage("1-0", 26.7, 8, 30))
        )

        val homePlayers = listOf(
            Player("rm1", "Vinícius Júnior", "rma", "FWD", 7, 21, 1720, 14, 8, 4, 0, 8.4, true, "Au sommet"),
            Player("rm2", "Jude Bellingham", "rma", "MID", 5, 20, 1690, 10, 7, 3, 0, 8.2, true, "Excellente"),
            Player("rm3", "Kylian Mbappé", "rma", "FWD", 9, 22, 1850, 16, 4, 1, 0, 8.3, true, "Très prolifique"),
            Player("rm4", "Federico Valverde", "rma", "MID", 8, 23, 2010, 5, 5, 2, 0, 7.9, false, "Infatigable"),
            Player("rm5", "Thibaut Courtois", "rma", "GK", 1, 18, 1620, 0, 0, 0, 0, 7.8, false, "Décisif")
        )

        val awayPlayers = listOf(
            Player("mc1", "Erling Haaland", "mci", "FWD", 9, 22, 1890, 21, 2, 1, 0, 8.5, true, "Monstrueuse"),
            Player("mc2", "Kevin De Bruyne", "mci", "MID", 17, 16, 1180, 5, 11, 1, 0, 8.3, true, "Magique"),
            Player("mc3", "Phil Foden", "mci", "MID", 47, 20, 1540, 9, 6, 2, 0, 7.8, false, "Très bonne"),
            Player("mc4", "Bernardo Silva", "mci", "MID", 20, 21, 1750, 4, 7, 3, 0, 7.7, false, "Régulier"),
            Player("mc5", "Ederson", "mci", "GK", 31, 21, 1890, 0, 0, 3, 0, 7.2, false, "Bonne")
        )

        val homeAbsences = listOf(
            Absence("rma_a1", "Dani Carvajal", "rma", "DEF", "Rupture des ligaments", "Crucial", true, "Saison terminée", "Repli défensif droit exposé"),
            Absence("rma_a2", "Éder Militão", "rma", "DEF", "Rééducation genou", "Crucial", true, "Avril 2026", "Charnière recomposée")
        )

        val awayAbsences = listOf(
            Absence("mci_a1", "Rodri", "mci", "MID", "Rupture ligament croisé", "Crucial", true, "Mai 2026", "Perte de contrôle axial (-18% transition)")
        )

        val odds = listOf(
            OddsItem("1X2", "Victoire Real Madrid (1)", 2.45, 2.65, -7.5, "BetReference", 44.0, 7.8),
            OddsItem("1X2", "Match Nul (X)", 3.60, 3.50, 2.8, "BetReference", 28.0, 0.8),
            OddsItem("1X2", "Victoire Man City (2)", 2.75, 2.60, 5.7, "BetReference", 28.0, -23.0),
            OddsItem("BTTS", "Les deux marquent (OUI)", 1.52, 1.60, -5.0, "BetReference", 72.0, 9.4),
            OddsItem("Over/Under 2.5", "Plus de 2.5 Buts", 1.58, 1.68, -6.0, "BetReference", 70.0, 10.6)
        )

        val valueBets = listOf(
            ValueBetItem(
                market = "Les Deux Équipes Marquent",
                selection = "BTTS - Oui",
                currentOdds = 1.52,
                impliedProbabilityPercent = 65.8,
                dataEstimatedProbabilityPercent = 75.0,
                edgeValuePercent = 14.0,
                quality = ValueQuality.POSITIVE_STRONG,
                explanation = "75% de BTTS dans les confrontations directes récentes et deux attaques de classe mondiale (Mbappé/Vini vs Haaland/De Bruyne) combinées à des absences défensives clés (Rodri, Carvajal, Militão)."
            ),
            ValueBetItem(
                market = "Total Buts Match",
                selection = "Plus de 2.5 Buts (Over 2.5)",
                currentOdds = 1.58,
                impliedProbabilityPercent = 63.3,
                dataEstimatedProbabilityPercent = 70.0,
                edgeValuePercent = 10.6,
                quality = ValueQuality.POSITIVE_STRONG,
                explanation = "Moyenne cumulée de 4.3 buts par match sur les 30 derniers rendez-vous de Coupe d'Europe des deux géants."
            )
        )

        val synthesis = DieselSynthesis(
            dominantTeamName = "Partage équilibré (Léger Real)",
            advantageSummary = "Confrontation de très haut niveau à fort potentiel de buts des deux côtés",
            formScoreA = 84,
            formScoreB = 76,
            attackScoreA = 92,
            attackScoreB = 91,
            defenseScoreA = 70,
            defenseScoreB = 68,
            halfTimeIndex = 75,
            overallConfidenceScore = 79,
            mainPredictionTitle = "Les deux équipes marquent (BTTS - Oui)",
            mainPredictionMarket = "Buts des deux équipes",
            mainPredictionOdds = 1.52,
            probableHalfTimeScore = "1-1",
            probableFullTimeScore = "2-2",
            aiAnalyticalSummary = StatisticalEngine.generateAiSummary("Real Madrid", "Man City", statsHome, statsAway, h2h, homeAbsences, awayAbsences)
        )

        return FootballMatch(
            id = "m2_rma_mci",
            league = LEAGUE_UCL,
            homeTeam = TEAM_RMA,
            awayTeam = TEAM_MCI,
            matchDateTime = "Demain 21:00",
            timestampMillis = System.currentTimeMillis() + 86400000L,
            status = MatchStatus.SCHEDULED,
            stats30Home = statsHome,
            stats30Away = statsAway,
            formHome = formHome,
            formAway = formAway,
            h2h = h2h,
            halfTimeStats = htAnalysis,
            frequentScores = frequentScores,
            homePlayers = homePlayers,
            awayPlayers = awayPlayers,
            homeAbsences = homeAbsences,
            awayAbsences = awayAbsences,
            odds = odds,
            valueBets = valueBets,
            synthesis = synthesis,
            isFeatured = true,
            viewsCount = 31200
        )
    }

    private fun createArsenalVsChelseaMatch(): FootballMatch {
        val statsHome = Stats30(
            matchesAnalyzed = 30,
            wins = 20,
            draws = 6,
            losses = 4,
            winRatePercent = 66.7,
            goalsScored = 59,
            goalsConceded = 22,
            avgGoalsScored = 1.97,
            avgGoalsConceded = 0.73,
            over05Percent = 93.3,
            over15Percent = 80.0,
            over25Percent = 56.7,
            over35Percent = 30.0,
            under15Percent = 20.0,
            under25Percent = 43.3,
            under35Percent = 70.0,
            bttsPercent = 46.7,
            cleanSheetsCount = 15,
            cleanSheetPercent = 50.0,
            failedToScoreCount = 3,
            failedToScorePercent = 10.0,
            firstGoalScoredPercent = 73.3,
            firstGoalConcededPercent = 26.7
        )

        val statsAway = Stats30(
            matchesAnalyzed = 30,
            wins = 16,
            draws = 7,
            losses = 7,
            winRatePercent = 53.3,
            goalsScored = 54,
            goalsConceded = 36,
            avgGoalsScored = 1.80,
            avgGoalsConceded = 1.20,
            over05Percent = 96.7,
            over15Percent = 83.3,
            over25Percent = 60.0,
            over35Percent = 36.7,
            under15Percent = 16.7,
            under25Percent = 40.0,
            under35Percent = 63.3,
            bttsPercent = 60.0,
            cleanSheetsCount = 8,
            cleanSheetPercent = 26.7,
            failedToScoreCount = 4,
            failedToScorePercent = 13.3,
            firstGoalScoredPercent = 56.7,
            firstGoalConcededPercent = 43.3
        )

        val formHome = FormBreakdown(
            last5 = listOf(
                PastMatchResult("Leicester", true, 2, 0, MatchResult.WIN, "15/02", "PL"),
                PastMatchResult("Man City", true, 2, 1, MatchResult.WIN, "08/02", "PL"),
                PastMatchResult("Wolves", false, 1, 0, MatchResult.WIN, "01/02", "PL"),
                PastMatchResult("Girona", false, 2, 1, MatchResult.WIN, "29/01", "UCL"),
                PastMatchResult("Aston Villa", true, 2, 2, MatchResult.DRAW, "25/01", "PL")
            ),
            last10 = emptyList(),
            last15 = emptyList(),
            last30 = emptyList(),
            formScore = 90
        )

        val formAway = FormBreakdown(
            last5 = listOf(
                PastMatchResult("Man City", false, 1, 3, MatchResult.LOSS, "15/02", "PL"),
                PastMatchResult("West Ham", true, 2, 1, MatchResult.WIN, "08/02", "PL"),
                PastMatchResult("Brighton", false, 2, 2, MatchResult.DRAW, "01/02", "PL"),
                PastMatchResult("Gent", false, 3, 0, MatchResult.WIN, "29/01", "UECL"),
                PastMatchResult("Bournemouth", true, 3, 1, MatchResult.WIN, "25/01", "PL")
            ),
            last10 = emptyList(),
            last15 = emptyList(),
            last30 = emptyList(),
            formScore = 65
        )

        val h2h = H2HStats(
            totalMatches = 8,
            teamAWins = 5,
            draws = 2,
            teamBWins = 1,
            teamAGoals = 16,
            teamBGoals = 7,
            over15Percent = 75.0,
            over25Percent = 62.5,
            bttsPercent = 50.0,
            cleanSheetsA = 4,
            cleanSheetsB = 1,
            recentClashes = listOf(
                H2HClash("10/11/2024", "PL", "che", "ars", 1, 1, "0-0"),
                H2HClash("23/04/2024", "PL", "ars", "che", 5, 0, "1-0"),
                H2HClash("21/10/2023", "PL", "che", "ars", 2, 2, "1-0"),
                H2HClash("02/05/2023", "PL", "ars", "che", 3, 1, "3-0")
            )
        )

        val htAnalysis = HalfTimeAnalysis(
            mostProbableScore = "1-0",
            score00Percent = 30.0,
            score10Percent = 36.7,
            score01Percent = 10.0,
            score11Percent = 13.3,
            score20Percent = 6.7,
            score02Percent = 3.3,
            avgGoalsFirstHalf = 1.05,
            over05HtPercent = 70.0,
            teamScoringFirstHalf = "Arsenal (73%)",
            teamConcedingFirstHalf = "Chelsea (40%)",
            htConfidenceScore = 82
        )

        val frequentScores = FrequentScoresAnalysis(
            overallTopScores = listOf(
                ScorePercentage("2-0", 19.5, 6, 30),
                ScorePercentage("2-1", 16.5, 5, 30),
                ScorePercentage("1-0", 15.0, 5, 30),
                ScorePercentage("1-1", 12.0, 4, 30)
            ),
            homeOnlyScores = listOf(ScorePercentage("2-0", 25.0, 4, 15)),
            awayOnlyScores = listOf(ScorePercentage("1-1", 20.0, 3, 15)),
            h2hScores = listOf(ScorePercentage("3-1", 25.0, 2, 8)),
            recentScores = listOf(ScorePercentage("2-0", 25.0, 2, 8)),
            halfTimeScores = listOf(ScorePercentage("1-0", 36.7, 11, 30))
        )

        val homePlayers = listOf(
            Player("ars1", "Bukayo Saka", "ars", "FWD", 7, 20, 1680, 9, 11, 2, 0, 8.2, true, "Forme étincelante"),
            Player("ars2", "Martin Ødegaard", "ars", "MID", 8, 18, 1520, 5, 8, 1, 0, 8.0, true, "Meneur d'élite"),
            Player("ars3", "Gabriel Magalhães", "ars", "DEF", 6, 22, 1980, 4, 1, 4, 0, 7.9, false, "Roc défensif"),
            Player("ars4", "William Saliba", "ars", "DEF", 2, 22, 1980, 1, 0, 2, 0, 8.1, true, "Impérial"),
            Player("ars5", "David Raya", "ars", "GK", 22, 22, 1980, 0, 0, 1, 0, 7.8, false, "Mur d'acier")
        )

        val awayPlayers = listOf(
            Player("che1", "Cole Palmer", "che", "FWD", 20, 22, 1890, 14, 7, 3, 0, 8.3, true, "Indispensable"),
            Player("che2", "Nicolas Jackson", "che", "FWD", 15, 21, 1620, 10, 4, 5, 0, 7.4, false, "Bonne"),
            Player("che3", "Moisés Caicedo", "che", "MID", 25, 22, 1940, 2, 3, 6, 0, 7.6, true, "Impact physique"),
            Player("che4", "Levi Colwill", "che", "DEF", 6, 21, 1820, 1, 0, 4, 0, 7.2, false, "Régulier"),
            Player("che5", "Robert Sánchez", "che", "GK", 1, 22, 1980, 0, 0, 2, 0, 6.9, false, "Irrégulier")
        )

        val homeAbsences = listOf(
            Absence("ars_a1", "Jurriën Timber", "ars", "DEF", "Gêne musculaire", "Rotation", false, "Incertain", "Option disponible sur le banc")
        )

        val awayAbsences = listOf(
            Absence("che_a1", "Reece James", "che", "DEF", "Ischio-jambiers", "Majeur", true, "Fin Mars 2026", "Côté droit défensif fragilisé")
        )

        val odds = listOf(
            OddsItem("1X2", "Victoire Arsenal (1)", 1.78, 1.92, -7.3, "BetReference", 62.0, 10.4),
            OddsItem("1X2", "Match Nul (X)", 3.80, 3.65, 4.1, "BetReference", 23.0, -12.6),
            OddsItem("1X2", "Victoire Chelsea (2)", 4.50, 4.10, 9.8, "BetReference", 15.0, -32.5),
            OddsItem("Under/Over 2.5", "Moins de 2.5 Buts (Under)", 2.05, 1.95, 5.1, "BetReference", 53.0, 8.7),
            OddsItem("Clean Sheet", "Arsenal Clean Sheet (Oui)", 2.40, 2.60, -7.7, "BetReference", 50.0, 20.0)
        )

        val valueBets = listOf(
            ValueBetItem(
                market = "1X2 (Temps Réglementaire)",
                selection = "Victoire Arsenal",
                currentOdds = 1.78,
                impliedProbabilityPercent = 56.2,
                dataEstimatedProbabilityPercent = 62.0,
                edgeValuePercent = 10.4,
                quality = ValueQuality.POSITIVE_STRONG,
                explanation = "Arsenal affiche 50% de clean sheets sur 30 matchs et 5 victoires sur les 8 derniers derbies face aux Blues à l'Emirates."
            ),
            ValueBetItem(
                market = "Arsenal Clean Sheet",
                selection = "Arsenal garde sa cage inviolée",
                currentOdds = 2.40,
                impliedProbabilityPercent = 41.7,
                dataEstimatedProbabilityPercent = 50.0,
                edgeValuePercent = 20.0,
                quality = ValueQuality.POSITIVE_STRONG,
                explanation = "La défense Saliba-Gabriel n'encaisse que 0.73 but/match à domicile, créant une valeur estimée majeure de +20.0%."
            )
        )

        val synthesis = DieselSynthesis(
            dominantTeamName = "Arsenal FC",
            advantageSummary = "Solidité défensive exemplaire et supériorité structurelle à l'Emirates",
            formScoreA = 90,
            formScoreB = 65,
            attackScoreA = 83,
            attackScoreB = 76,
            defenseScoreA = 91,
            defenseScoreB = 68,
            halfTimeIndex = 82,
            overallConfidenceScore = 84,
            mainPredictionTitle = "Victoire Arsenal",
            mainPredictionMarket = "1X2 (Temps Réglementaire)",
            mainPredictionOdds = 1.78,
            probableHalfTimeScore = "1-0",
            probableFullTimeScore = "2-0",
            aiAnalyticalSummary = StatisticalEngine.generateAiSummary("Arsenal", "Chelsea", statsHome, statsAway, h2h, homeAbsences, awayAbsences)
        )

        return FootballMatch(
            id = "m3_ars_che",
            league = LEAGUE_PL,
            homeTeam = TEAM_ARS,
            awayTeam = TEAM_CHE,
            matchDateTime = "Samedi 18:30",
            timestampMillis = System.currentTimeMillis() + 172800000L,
            status = MatchStatus.SCHEDULED,
            stats30Home = statsHome,
            stats30Away = statsAway,
            formHome = formHome,
            formAway = formAway,
            h2h = h2h,
            halfTimeStats = htAnalysis,
            frequentScores = frequentScores,
            homePlayers = homePlayers,
            awayPlayers = awayPlayers,
            homeAbsences = homeAbsences,
            awayAbsences = awayAbsences,
            odds = odds,
            valueBets = valueBets,
            synthesis = synthesis,
            isFeatured = true,
            viewsCount = 22400
        )
    }

    private fun createBarcaVsAtleticoMatch(): FootballMatch {
        val statsHome = Stats30(
            matchesAnalyzed = 30,
            wins = 21,
            draws = 4,
            losses = 5,
            winRatePercent = 70.0,
            goalsScored = 75,
            goalsConceded = 31,
            avgGoalsScored = 2.50,
            avgGoalsConceded = 1.03,
            over05Percent = 96.7,
            over15Percent = 86.7,
            over25Percent = 76.7,
            over35Percent = 53.3,
            under15Percent = 13.3,
            under25Percent = 23.3,
            under35Percent = 46.7,
            bttsPercent = 63.3,
            cleanSheetsCount = 11,
            cleanSheetPercent = 36.7,
            failedToScoreCount = 2,
            failedToScorePercent = 6.7,
            firstGoalScoredPercent = 73.3,
            firstGoalConcededPercent = 26.7
        )

        val statsAway = Stats30(
            matchesAnalyzed = 30,
            wins = 18,
            draws = 8,
            losses = 4,
            winRatePercent = 60.0,
            goalsScored = 52,
            goalsConceded = 23,
            avgGoalsScored = 1.73,
            avgGoalsConceded = 0.77,
            over05Percent = 93.3,
            over15Percent = 76.7,
            over25Percent = 46.7,
            over35Percent = 26.7,
            under15Percent = 23.3,
            under25Percent = 53.3,
            under35Percent = 73.3,
            bttsPercent = 46.7,
            cleanSheetsCount = 14,
            cleanSheetPercent = 46.7,
            failedToScoreCount = 4,
            failedToScorePercent = 13.3,
            firstGoalScoredPercent = 66.7,
            firstGoalConcededPercent = 33.3
        )

        val formHome = FormBreakdown(
            last5 = listOf(
                PastMatchResult("Sevilla", true, 4, 1, MatchResult.WIN, "15/02", "LaLiga"),
                PastMatchResult("Alavés", false, 3, 0, MatchResult.WIN, "09/02", "LaLiga"),
                PastMatchResult("Valencia", true, 5, 0, MatchResult.WIN, "02/02", "LaLiga"),
                PastMatchResult("Atalanta", true, 2, 2, MatchResult.DRAW, "29/01", "UCL"),
                PastMatchResult("Getafe", false, 1, 1, MatchResult.DRAW, "26/01", "LaLiga")
            ),
            last10 = emptyList(),
            last15 = emptyList(),
            last30 = emptyList(),
            formScore = 86
        )

        val formAway = FormBreakdown(
            last5 = listOf(
                PastMatchResult("Celta Vigo", true, 2, 0, MatchResult.WIN, "15/02", "LaLiga"),
                PastMatchResult("Mallorca", false, 1, 0, MatchResult.WIN, "08/02", "LaLiga"),
                PastMatchResult("Real Sociedad", true, 1, 1, MatchResult.DRAW, "01/02", "LaLiga"),
                PastMatchResult("Salzburg", true, 4, 1, MatchResult.WIN, "29/01", "UCL"),
                PastMatchResult("Villarreal", false, 2, 1, MatchResult.WIN, "25/01", "LaLiga")
            ),
            last10 = emptyList(),
            last15 = emptyList(),
            last30 = emptyList(),
            formScore = 82
        )

        val h2h = H2HStats(
            totalMatches = 8,
            teamAWins = 5,
            draws = 1,
            teamBWins = 2,
            teamAGoals = 14,
            teamBGoals = 8,
            over15Percent = 62.5,
            over25Percent = 50.0,
            bttsPercent = 37.5,
            cleanSheetsA = 4,
            cleanSheetsB = 2,
            recentClashes = listOf(
                H2HClash("21/12/2024", "LaLiga", "bar", "atm", 1, 2, "1-0"),
                H2HClash("17/03/2024", "LaLiga", "atm", "bar", 0, 3, "0-1"),
                H2HClash("03/12/2023", "LaLiga", "bar", "atm", 1, 0, "1-0"),
                H2HClash("23/04/2023", "LaLiga", "bar", "atm", 1, 0, "1-0")
            )
        )

        val htAnalysis = HalfTimeAnalysis(
            mostProbableScore = "1-0",
            score00Percent = 33.3,
            score10Percent = 36.7,
            score01Percent = 13.3,
            score11Percent = 10.0,
            score20Percent = 3.3,
            score02Percent = 3.4,
            avgGoalsFirstHalf = 1.15,
            over05HtPercent = 66.7,
            teamScoringFirstHalf = "Barça (73%)",
            teamConcedingFirstHalf = "Atlético (27%)",
            htConfidenceScore = 77
        )

        val frequentScores = FrequentScoresAnalysis(
            overallTopScores = listOf(
                ScorePercentage("2-1", 18.0, 5, 30),
                ScorePercentage("1-0", 17.0, 5, 30),
                ScorePercentage("2-0", 14.0, 4, 30),
                ScorePercentage("1-1", 13.0, 4, 30)
            ),
            homeOnlyScores = listOf(ScorePercentage("2-1", 20.0, 3, 15)),
            awayOnlyScores = listOf(ScorePercentage("0-1", 18.0, 3, 15)),
            h2hScores = listOf(ScorePercentage("1-0", 37.5, 3, 8)),
            recentScores = listOf(ScorePercentage("2-1", 25.0, 2, 8)),
            halfTimeScores = listOf(ScorePercentage("1-0", 36.7, 11, 30))
        )

        val homePlayers = listOf(
            Player("bar1", "Lamine Yamal", "bar", "FWD", 19, 21, 1720, 8, 12, 1, 0, 8.6, true, "Génie précoce"),
            Player("bar2", "Robert Lewandowski", "bar", "FWD", 9, 22, 1850, 19, 3, 2, 0, 8.4, true, "Finition létale"),
            Player("bar3", "Raphinha", "bar", "FWD", 11, 21, 1780, 13, 9, 3, 0, 8.5, true, "Dynamiteur"),
            Player("bar4", "Pedri", "bar", "MID", 8, 20, 1610, 4, 6, 2, 0, 8.1, false, "Métronome"),
            Player("bar5", "Pau Cubarsí", "bar", "DEF", 2, 21, 1790, 0, 1, 3, 0, 7.8, false, "Relance pure")
        )

        val awayPlayers = listOf(
            Player("atm1", "Antoine Griezmann", "atm", "FWD", 7, 22, 1820, 11, 7, 1, 0, 8.2, true, "Chef d'orchestre"),
            Player("atm2", "Julián Álvarez", "atm", "FWD", 19, 22, 1690, 12, 4, 2, 0, 8.0, true, "Pressing & finition"),
            Player("atm3", "Rodrigo De Paul", "atm", "MID", 5, 21, 1650, 3, 5, 7, 0, 7.5, false, "Guerrier"),
            Player("atm4", "José María Giménez", "atm", "DEF", 2, 17, 1430, 1, 0, 4, 0, 7.7, false, "Pilier défensif"),
            Player("atm5", "Jan Oblak", "atm", "GK", 13, 22, 1980, 0, 0, 1, 0, 8.0, true, "Garantie sécurité")
        )

        val homeAbsences = listOf(
            Absence("bar_a1", "Gavi", "bar", "MID", "Gestion du temps de jeu", "Majeur", false, "Disponible", "Rôle d'impact player")
        )

        val awayAbsences = listOf(
            Absence("atm_a1", "Robin Le Normand", "atm", "DEF", "Contusion crânienne", "Majeur", true, "Fin Février 2026", "Ajustement charnière axiale")
        )

        val odds = listOf(
            OddsItem("1X2", "Victoire FC Barcelone (1)", 1.85, 2.05, -9.8, "BetReference", 58.0, 7.3),
            OddsItem("1X2", "Match Nul (X)", 3.75, 3.60, 4.2, "BetReference", 24.0, -10.0),
            OddsItem("1X2", "Victoire Atlético (2)", 4.00, 3.60, 11.1, "BetReference", 18.0, -28.0),
            OddsItem("Over/Under 2.5", "Plus de 2.5 Buts", 1.66, 1.78, -6.7, "BetReference", 66.0, 9.6)
        )

        val valueBets = listOf(
            ValueBetItem(
                market = "1X2 (Temps Réglementaire)",
                selection = "Victoire Barcelone",
                currentOdds = 1.85,
                impliedProbabilityPercent = 54.1,
                dataEstimatedProbabilityPercent = 58.0,
                edgeValuePercent = 7.3,
                quality = ValueQuality.POSITIVE_MODERATE,
                explanation = "Barcelone tourne à 2.5 buts/match en Liga avec le trident Yamal-Lewandowski-Raphinha particulièrement en verve."
            )
        )

        val synthesis = DieselSynthesis(
            dominantTeamName = "FC Barcelone",
            advantageSummary = "Puissance offensive barcelonaise face au bloc compact des Colchoneros",
            formScoreA = 86,
            formScoreB = 82,
            attackScoreA = 93,
            attackScoreB = 78,
            defenseScoreA = 74,
            defenseScoreB = 85,
            halfTimeIndex = 77,
            overallConfidenceScore = 78,
            mainPredictionTitle = "Victoire FC Barcelone ou Nul & +1.5 But",
            mainPredictionMarket = "Double Chance Combo",
            mainPredictionOdds = 1.50,
            probableHalfTimeScore = "1-0",
            probableFullTimeScore = "2-1",
            aiAnalyticalSummary = StatisticalEngine.generateAiSummary("Barcelone", "Atlético", statsHome, statsAway, h2h, homeAbsences, awayAbsences)
        )

        return FootballMatch(
            id = "m4_bar_atm",
            league = LEAGUE_LIGA,
            homeTeam = TEAM_BAR,
            awayTeam = TEAM_ATM,
            matchDateTime = "Dimanche 21:00",
            timestampMillis = System.currentTimeMillis() + 259200000L,
            status = MatchStatus.SCHEDULED,
            stats30Home = statsHome,
            stats30Away = statsAway,
            formHome = formHome,
            formAway = formAway,
            h2h = h2h,
            halfTimeStats = htAnalysis,
            frequentScores = frequentScores,
            homePlayers = homePlayers,
            awayPlayers = awayPlayers,
            homeAbsences = homeAbsences,
            awayAbsences = awayAbsences,
            odds = odds,
            valueBets = valueBets,
            synthesis = synthesis,
            isFeatured = false,
            viewsCount = 15900
        )
    }

    private fun createInterVsMilanMatch(): FootballMatch {
        val statsHome = Stats30(
            matchesAnalyzed = 30,
            wins = 20,
            draws = 5,
            losses = 5,
            winRatePercent = 66.7,
            goalsScored = 61,
            goalsConceded = 25,
            avgGoalsScored = 2.03,
            avgGoalsConceded = 0.83,
            over05Percent = 96.7,
            over15Percent = 80.0,
            over25Percent = 63.3,
            over35Percent = 36.7,
            under15Percent = 20.0,
            under25Percent = 36.7,
            under35Percent = 63.3,
            bttsPercent = 53.3,
            cleanSheetsCount = 13,
            cleanSheetPercent = 43.3,
            failedToScoreCount = 3,
            failedToScorePercent = 10.0,
            firstGoalScoredPercent = 70.0,
            firstGoalConcededPercent = 30.0
        )

        val statsAway = Stats30(
            matchesAnalyzed = 30,
            wins = 16,
            draws = 6,
            losses = 8,
            winRatePercent = 53.3,
            goalsScored = 51,
            goalsConceded = 34,
            avgGoalsScored = 1.70,
            avgGoalsConceded = 1.13,
            over05Percent = 93.3,
            over15Percent = 80.0,
            over25Percent = 60.0,
            over35Percent = 33.3,
            under15Percent = 20.0,
            under25Percent = 40.0,
            under35Percent = 66.7,
            bttsPercent = 56.7,
            cleanSheetsCount = 9,
            cleanSheetPercent = 30.0,
            failedToScoreCount = 5,
            failedToScorePercent = 16.7,
            firstGoalScoredPercent = 56.7,
            firstGoalConcededPercent = 43.3
        )

        val formHome = FormBreakdown(
            last5 = listOf(
                PastMatchResult("Juventus", true, 1, 0, MatchResult.WIN, "15/02", "Serie A"),
                PastMatchResult("Fiorentina", false, 2, 1, MatchResult.WIN, "09/02", "Serie A"),
                PastMatchResult("Monza", true, 3, 0, MatchResult.WIN, "02/02", "Serie A"),
                PastMatchResult("Monaco", true, 3, 1, MatchResult.WIN, "29/01", "UCL"),
                PastMatchResult("Lecce", false, 1, 1, MatchResult.DRAW, "25/01", "Serie A")
            ),
            last10 = emptyList(),
            last15 = emptyList(),
            last30 = emptyList(),
            formScore = 88
        )

        val formAway = FormBreakdown(
            last5 = listOf(
                PastMatchResult("Empoli", true, 2, 0, MatchResult.WIN, "15/02", "Serie A"),
                PastMatchResult("Roma", false, 1, 2, MatchResult.LOSS, "08/02", "Serie A"),
                PastMatchResult("Parma", true, 3, 1, MatchResult.WIN, "01/02", "Serie A"),
                PastMatchResult("Girona", true, 1, 0, MatchResult.WIN, "29/01", "UCL"),
                PastMatchResult("Torino", false, 2, 2, MatchResult.DRAW, "25/01", "Serie A")
            ),
            last10 = emptyList(),
            last15 = emptyList(),
            last30 = emptyList(),
            formScore = 70
        )

        val h2h = H2HStats(
            totalMatches = 8,
            teamAWins = 6,
            draws = 0,
            teamBWins = 2,
            teamAGoals = 17,
            teamBGoals = 6,
            over15Percent = 75.0,
            over25Percent = 62.5,
            bttsPercent = 37.5,
            cleanSheetsA = 5,
            cleanSheetsB = 1,
            recentClashes = listOf(
                H2HClash("22/09/2024", "Serie A", "int", "mil", 1, 2, "1-1"),
                H2HClash("22/04/2024", "Serie A", "mil", "int", 1, 2, "0-1"),
                H2HClash("16/09/2023", "Serie A", "int", "mil", 5, 1, "2-0"),
                H2HClash("16/05/2023", "UCL", "int", "mil", 1, 0, "0-0")
            )
        )

        val htAnalysis = HalfTimeAnalysis(
            mostProbableScore = "1-0",
            score00Percent = 26.7,
            score10Percent = 40.0,
            score01Percent = 13.3,
            score11Percent = 13.3,
            score20Percent = 3.3,
            score02Percent = 3.4,
            avgGoalsFirstHalf = 1.10,
            over05HtPercent = 73.3,
            teamScoringFirstHalf = "Inter (70%)",
            teamConcedingFirstHalf = "Milan (43%)",
            htConfidenceScore = 80
        )

        val frequentScores = FrequentScoresAnalysis(
            overallTopScores = listOf(
                ScorePercentage("2-0", 18.0, 5, 30),
                ScorePercentage("2-1", 16.0, 5, 30),
                ScorePercentage("1-0", 15.0, 5, 30),
                ScorePercentage("1-1", 12.0, 4, 30)
            ),
            homeOnlyScores = listOf(ScorePercentage("2-0", 22.0, 3, 15)),
            awayOnlyScores = listOf(ScorePercentage("1-1", 20.0, 3, 15)),
            h2hScores = listOf(ScorePercentage("2-1", 25.0, 2, 8)),
            recentScores = listOf(ScorePercentage("2-1", 25.0, 2, 8)),
            halfTimeScores = listOf(ScorePercentage("1-0", 40.0, 12, 30))
        )

        val homePlayers = listOf(
            Player("int1", "Lautaro Martínez", "int", "FWD", 10, 21, 1720, 13, 5, 3, 0, 8.2, true, "Capitaine leader"),
            Player("int2", "Marcus Thuram", "int", "FWD", 9, 21, 1690, 11, 6, 2, 0, 8.0, true, "Perforateur"),
            Player("int3", "Nicolò Barella", "int", "MID", 23, 20, 1650, 3, 7, 4, 0, 7.9, false, "Moteur"),
            Player("int4", "Hakan Çalhanoğlu", "int", "MID", 20, 19, 1520, 6, 4, 3, 0, 8.1, true, "Métronome"),
            Player("int5", "Yann Sommer", "int", "GK", 1, 22, 1980, 0, 0, 1, 0, 7.7, false, "Assurance tout risque")
        )

        val awayPlayers = listOf(
            Player("mil1", "Rafael Leão", "mil", "FWD", 10, 20, 1580, 8, 8, 2, 0, 8.0, true, "Vitesse foudroyante"),
            Player("mil2", "Christian Pulisic", "mil", "FWD", 11, 21, 1710, 10, 6, 2, 0, 8.1, true, "Homme en forme"),
            Player("mil3", "Tijjani Reijnders", "mil", "MID", 14, 22, 1920, 5, 4, 3, 0, 7.8, false, "Rayonnement"),
            Player("mil4", "Theo Hernández", "mil", "DEF", 19, 20, 1750, 4, 4, 5, 1, 7.6, false, "Piston percutant"),
            Player("mil5", "Mike Maignan", "mil", "GK", 16, 21, 1890, 0, 0, 1, 0, 7.8, true, "Mur Magic Mike")
        )

        val homeAbsences = listOf(
            Absence("int_a1", "Carlos Augusto", "int", "DEF", "Fatigue musculaire", "Rotation", false, "Disponible", "Prêt pour entrer en fin de match")
        )

        val awayAbsences = listOf(
            Absence("mil_a1", "Ismaël Bennacer", "mil", "MID", "Mollet", "Majeur", true, "Fin Mars 2026", "Densité axiale diminuée")
        )

        val odds = listOf(
            OddsItem("1X2", "Victoire Inter Milan (1)", 1.95, 2.15, -9.3, "BetReference", 56.0, 9.2),
            OddsItem("1X2", "Match Nul (X)", 3.50, 3.40, 2.9, "BetReference", 26.0, -9.0),
            OddsItem("1X2", "Victoire AC Milan (2)", 3.90, 3.50, 11.4, "BetReference", 18.0, -29.8)
        )

        val valueBets = listOf(
            ValueBetItem(
                market = "1X2 (Temps Réglementaire)",
                selection = "Victoire Inter Milan",
                currentOdds = 1.95,
                impliedProbabilityPercent = 51.3,
                dataEstimatedProbabilityPercent = 56.0,
                edgeValuePercent = 9.2,
                quality = ValueQuality.POSITIVE_MODERATE,
                explanation = "L'Inter a remporté 6 des 8 derniers derbies de la Madonnina et possède une solidité défensive supérieure (0.83 but encaissé/m)."
            )
        )

        val synthesis = DieselSynthesis(
            dominantTeamName = "Inter Milan",
            advantageSummary = "Avantage structurel pour les Nerazzurri dans le Derby de la Madonnina",
            formScoreA = 88,
            formScoreB = 70,
            attackScoreA = 85,
            attackScoreB = 78,
            defenseScoreA = 88,
            defenseScoreB = 72,
            halfTimeIndex = 80,
            overallConfidenceScore = 80,
            mainPredictionTitle = "Victoire Inter Milan",
            mainPredictionMarket = "1X2 (Temps Réglementaire)",
            mainPredictionOdds = 1.95,
            probableHalfTimeScore = "1-0",
            probableFullTimeScore = "2-1",
            aiAnalyticalSummary = StatisticalEngine.generateAiSummary("Inter Milan", "AC Milan", statsHome, statsAway, h2h, homeAbsences, awayAbsences)
        )

        return FootballMatch(
            id = "m5_int_mil",
            league = LEAGUE_SERIEA,
            homeTeam = TEAM_INT,
            awayTeam = TEAM_MIL,
            matchDateTime = "Dimanche 20:45",
            timestampMillis = System.currentTimeMillis() + 258000000L,
            status = MatchStatus.SCHEDULED,
            stats30Home = statsHome,
            stats30Away = statsAway,
            formHome = formHome,
            formAway = formAway,
            h2h = h2h,
            halfTimeStats = htAnalysis,
            frequentScores = frequentScores,
            homePlayers = homePlayers,
            awayPlayers = awayPlayers,
            homeAbsences = homeAbsences,
            awayAbsences = awayAbsences,
            odds = odds,
            valueBets = valueBets,
            synthesis = synthesis,
            isFeatured = false,
            viewsCount = 14200
        )
    }

    private fun createRdcVsCivMatch(): FootballMatch {
        val statsHome = Stats30(
            matchesAnalyzed = 30,
            wins = 16,
            draws = 9,
            losses = 5,
            winRatePercent = 53.3,
            goalsScored = 38,
            goalsConceded = 20,
            avgGoalsScored = 1.27,
            avgGoalsConceded = 0.67,
            over05Percent = 90.0,
            over15Percent = 66.7,
            over25Percent = 36.7,
            over35Percent = 16.7,
            under15Percent = 33.3,
            under25Percent = 63.3,
            under35Percent = 83.3,
            bttsPercent = 40.0,
            cleanSheetsCount = 14,
            cleanSheetPercent = 46.7,
            failedToScoreCount = 8,
            failedToScorePercent = 26.7,
            firstGoalScoredPercent = 56.7,
            firstGoalConcededPercent = 43.3
        )

        val statsAway = Stats30(
            matchesAnalyzed = 30,
            wins = 18,
            draws = 8,
            losses = 4,
            winRatePercent = 60.0,
            goalsScored = 45,
            goalsConceded = 22,
            avgGoalsScored = 1.50,
            avgGoalsConceded = 0.73,
            over05Percent = 90.0,
            over15Percent = 70.0,
            over25Percent = 40.0,
            over35Percent = 20.0,
            under15Percent = 30.0,
            under25Percent = 60.0,
            under35Percent = 80.0,
            bttsPercent = 43.3,
            cleanSheetsCount = 13,
            cleanSheetPercent = 43.3,
            failedToScoreCount = 6,
            failedToScorePercent = 20.0,
            firstGoalScoredPercent = 63.3,
            firstGoalConcededPercent = 36.7
        )

        val formHome = FormBreakdown(
            last5 = listOf(
                PastMatchResult("Tanzanie", false, 2, 0, MatchResult.WIN, "15/01", "Qualif CAN"),
                PastMatchResult("Guinée", true, 1, 0, MatchResult.WIN, "08/01", "Qualif CAN"),
                PastMatchResult("Éthiopie", false, 2, 0, MatchResult.WIN, "01/01", "Qualif CAN"),
                PastMatchResult("Sénégal", true, 1, 1, MatchResult.DRAW, "20/12", "Qualif CDM"),
                PastMatchResult("Togo", true, 1, 0, MatchResult.WIN, "12/12", "Qualif CDM")
            ),
            last10 = emptyList(),
            last15 = emptyList(),
            last30 = emptyList(),
            formScore = 85
        )

        val formAway = FormBreakdown(
            last5 = listOf(
                PastMatchResult("Zambie", true, 2, 0, MatchResult.WIN, "15/01", "Qualif CAN"),
                PastMatchResult("Sierra Leone", false, 1, 0, MatchResult.WIN, "08/01", "Qualif CAN"),
                PastMatchResult("Tchad", true, 4, 1, MatchResult.WIN, "01/01", "Qualif CAN"),
                PastMatchResult("Gabon", true, 1, 0, MatchResult.WIN, "20/12", "Qualif CDM"),
                PastMatchResult("Kenya", false, 0, 0, MatchResult.DRAW, "12/12", "Qualif CDM")
            ),
            last10 = emptyList(),
            last15 = emptyList(),
            last30 = emptyList(),
            formScore = 88
        )

        val h2h = H2HStats(
            totalMatches = 6,
            teamAWins = 1,
            draws = 3,
            teamBWins = 2,
            teamAGoals = 6,
            teamBGoals = 8,
            over15Percent = 50.0,
            over25Percent = 33.3,
            bttsPercent = 50.0,
            cleanSheetsA = 2,
            cleanSheetsB = 3,
            recentClashes = listOf(
                H2HClash("07/02/2024", "CAN Demi-Finale", "civ", "rdc", 1, 0, "0-0"),
                H2HClash("18/01/2023", "CHAN", "rdc", "civ", 0, 0, "0-0"),
                H2HClash("13/10/2019", "Amical", "civ", "rdc", 3, 1, "2-0")
            )
        )

        val htAnalysis = HalfTimeAnalysis(
            mostProbableScore = "0-0",
            score00Percent = 53.3,
            score10Percent = 20.0,
            score01Percent = 16.7,
            score11Percent = 6.7,
            score20Percent = 1.7,
            score02Percent = 1.6,
            avgGoalsFirstHalf = 0.65,
            over05HtPercent = 46.7,
            teamScoringFirstHalf = "Égalité / Verrouillé",
            teamConcedingFirstHalf = "Très rare (Under 0.5 HT dominant)",
            htConfidenceScore = 86
        )

        val frequentScores = FrequentScoresAnalysis(
            overallTopScores = listOf(
                ScorePercentage("1-0", 24.0, 7, 30),
                ScorePercentage("0-0", 22.0, 7, 30),
                ScorePercentage("1-1", 18.0, 5, 30),
                ScorePercentage("0-1", 16.0, 5, 30)
            ),
            homeOnlyScores = listOf(ScorePercentage("1-0", 30.0, 4, 15)),
            awayOnlyScores = listOf(ScorePercentage("0-0", 25.0, 4, 15)),
            h2hScores = listOf(ScorePercentage("0-0", 33.3, 2, 6), ScorePercentage("1-0", 33.3, 2, 6)),
            recentScores = listOf(ScorePercentage("1-0", 40.0, 2, 5)),
            halfTimeScores = listOf(ScorePercentage("0-0", 53.3, 16, 30))
        )

        val homePlayers = listOf(
            Player("rdc1", "Chancel Mbemba", "rdc", "DEF", 22, 21, 1890, 3, 1, 2, 0, 8.3, true, "Patron incontesté"),
            Player("rdc2", "Yoane Wissa", "rdc", "FWD", 20, 20, 1650, 7, 4, 1, 0, 8.1, true, "Percussion permanente"),
            Player("rdc3", "Meschack Elia", "rdc", "FWD", 13, 19, 1420, 4, 6, 2, 0, 7.7, false, "Vitesse pure"),
            Player("rdc4", "Samuel Moutoussamy", "rdc", "MID", 8, 21, 1780, 1, 2, 4, 0, 7.6, false, "Sentinelle"),
            Player("rdc5", "Dimitry Bertaud", "rdc", "GK", 16, 18, 1620, 0, 0, 1, 0, 7.8, false, "Impeccable")
        )

        val awayPlayers = listOf(
            Player("civ1", "Franck Kessié", "civ", "MID", 8, 22, 1920, 6, 4, 4, 0, 8.2, true, "Leader d'impact"),
            Player("civ2", "Simon Adingra", "civ", "FWD", 24, 20, 1640, 5, 7, 2, 0, 8.0, true, "Perforant"),
            Player("civ3", "Seko Fofana", "civ", "MID", 6, 19, 1580, 4, 3, 3, 0, 7.9, false, "Puissance"),
            Player("civ4", "Evan Ndicka", "civ", "DEF", 21, 21, 1890, 1, 1, 2, 0, 8.0, false, "Régulier"),
            Player("civ5", "Yahia Fofana", "civ", "GK", 1, 22, 1980, 0, 0, 2, 0, 7.9, false, "Solide")
        )

        val homeAbsences = listOf(
            Absence("rdc_a1", "Gaël Kakuta", "rdc", "MID", "Blessure cuisse", "Majeur", true, "Mars 2026", "Impact créatif")
        )

        val awayAbsences = listOf(
            Absence("civ_a1", "Sébastien Haller", "civ", "FWD", "Repos programmé", "Majeur", false, "Incertain", "Option sur le banc")
        )

        val odds = listOf(
            OddsItem("1X2", "Victoire RD Congo (1)", 3.10, 3.30, -6.1, "BetReference", 32.0, -0.8),
            OddsItem("1X2", "Match Nul (X)", 2.95, 2.90, 1.7, "BetReference", 38.0, 12.1),
            OddsItem("1X2", "Victoire Côte d'Ivoire (2)", 2.45, 2.35, 4.3, "BetReference", 30.0, -26.5),
            OddsItem("Under/Over 2.5", "Moins de 2.5 Buts (Under)", 1.48, 1.55, -4.5, "BetReference", 72.0, 6.6),
            OddsItem("Mi-temps", "Score 0-0 à la Mi-temps", 2.30, 2.10, 9.5, "BetReference", 53.3, 22.6)
        )

        val valueBets = listOf(
            ValueBetItem(
                market = "Mi-Temps Score Exact",
                selection = "0-0 à la mi-temps",
                currentOdds = 2.30,
                impliedProbabilityPercent = 43.5,
                dataEstimatedProbabilityPercent = 53.3,
                edgeValuePercent = 22.6,
                quality = ValueQuality.POSITIVE_STRONG,
                explanation = "53.3% des matchs de la RDC et de la CIV finissent à 0-0 à la pause grâce à deux blocs très disciplinés (Chancel Mbemba vs Ndicka). La cote de 2.30 génère une valeur de +22.6%."
            ),
            ValueBetItem(
                market = "Total Buts",
                selection = "Moins de 2.5 Buts (Under 2.5)",
                currentOdds = 1.48,
                impliedProbabilityPercent = 67.5,
                dataEstimatedProbabilityPercent = 72.0,
                edgeValuePercent = 6.6,
                quality = ValueQuality.POSITIVE_MODERATE,
                explanation = "Les deux sélections n'encaissent respectivement que 0.67 et 0.73 but/match sur les 30 dernières rencontres."
            )
        )

        val synthesis = DieselSynthesis(
            dominantTeamName = "Équilibre Tactique Strict",
            advantageSummary = "Choc très tactique et fermé dominé par deux rideaux défensifs étanches",
            formScoreA = 85,
            formScoreB = 88,
            attackScoreA = 70,
            attackScoreB = 73,
            defenseScoreA = 89,
            defenseScoreB = 87,
            halfTimeIndex = 90,
            overallConfidenceScore = 85,
            mainPredictionTitle = "Moins de 2.5 Buts (Under 2.5)",
            mainPredictionMarket = "Total Buts du Match",
            mainPredictionOdds = 1.48,
            probableHalfTimeScore = "0-0",
            probableFullTimeScore = "1-0",
            aiAnalyticalSummary = StatisticalEngine.generateAiSummary("RD Congo", "Côte d'Ivoire", statsHome, statsAway, h2h, homeAbsences, awayAbsences)
        )

        return FootballMatch(
            id = "m6_rdc_civ",
            league = LEAGUE_AFCON,
            homeTeam = TEAM_RDC,
            awayTeam = TEAM_CIV,
            matchDateTime = "Prochainement 20:00",
            timestampMillis = System.currentTimeMillis() + 345600000L,
            status = MatchStatus.SCHEDULED,
            stats30Home = statsHome,
            stats30Away = statsAway,
            formHome = formHome,
            formAway = formAway,
            h2h = h2h,
            halfTimeStats = htAnalysis,
            frequentScores = frequentScores,
            homePlayers = homePlayers,
            awayPlayers = awayPlayers,
            homeAbsences = homeAbsences,
            awayAbsences = awayAbsences,
            odds = odds,
            valueBets = valueBets,
            synthesis = synthesis,
            isFeatured = true,
            viewsCount = 28900
        )
    }

    fun getPredictionHistory(): List<PredictionHistoryItem> {
        return listOf(
            PredictionHistoryItem("h1", "Liverpool vs Man City", "Premier League", "12/02/2026", "Victoire Liverpool (1)", "1X2", 2.10, "2-0", true, 82, 1.10),
            PredictionHistoryItem("h2", "Bayern Munich vs Leverkusen", "Bundesliga", "11/02/2026", "Plus de 2.5 Buts", "Over/Under", 1.65, "3-2", true, 86, 0.65),
            PredictionHistoryItem("h3", "Inter Milan vs Juventus", "Serie A", "09/02/2026", "Victoire Inter Milan (1)", "1X2", 1.90, "1-0", true, 80, 0.90),
            PredictionHistoryItem("h4", "Real Madrid vs Atletico", "LaLiga", "08/02/2026", "Les deux marquent (Oui)", "BTTS", 1.70, "1-1", true, 78, 0.70),
            PredictionHistoryItem("h5", "Marseille vs Lyon", "Ligue 1", "07/02/2026", "Over 2.5 Buts", "Over/Under", 1.75, "1-0", false, 74, -1.00),
            PredictionHistoryItem("h6", "Arsenal vs Aston Villa", "Premier League", "05/02/2026", "Arsenal gagne & Clean Sheet", "Combo", 2.60, "2-0", true, 83, 1.60),
            PredictionHistoryItem("h7", "Dortmund vs Leipzig", "Bundesliga", "03/02/2026", "BTTS - Oui", "BTTS", 1.55, "2-1", true, 85, 0.55),
            PredictionHistoryItem("h8", "PSG vs Monaco", "Ligue 1", "01/02/2026", "Victoire PSG (1)", "1X2", 1.68, "2-1", true, 84, 0.68)
        )
    }

    val SUBSCRIPTION_PLANS = listOf(
        SubscriptionPlan(
            id = "plan_7d",
            durationTitle = "7 Jours VIP",
            durationDays = 7,
            prices = mapOf(
                "USD" to 4.99,
                "EUR" to 4.99,
                "GBP" to 3.99,
                "CDF" to 13500.0,
                "ZAR" to 95.0,
                "NGN" to 7500.0,
                "XOF" to 3250.0,
                "XAF" to 3250.0
            ),
            tag = "Découverte"
        ),
        SubscriptionPlan(
            id = "plan_1m",
            durationTitle = "1 Mois VIP",
            durationDays = 30,
            prices = mapOf(
                "USD" to 14.99,
                "EUR" to 14.99,
                "GBP" to 12.99,
                "CDF" to 40000.0,
                "ZAR" to 280.0,
                "NGN" to 22500.0,
                "XOF" to 9900.0,
                "XAF" to 9900.0
            ),
            tag = "Standard"
        ),
        SubscriptionPlan(
            id = "plan_3m",
            durationTitle = "3 Mois VIP",
            durationDays = 90,
            prices = mapOf(
                "USD" to 34.99,
                "EUR" to 34.99,
                "GBP" to 29.99,
                "CDF" to 95000.0,
                "ZAR" to 650.0,
                "NGN" to 52000.0,
                "XOF" to 22900.0,
                "XAF" to 22900.0
            ),
            tag = "Populaire",
            isPopular = true,
            discountPercent = 22
        ),
        SubscriptionPlan(
            id = "plan_6m",
            durationTitle = "6 Mois VIP",
            durationDays = 180,
            prices = mapOf(
                "USD" to 59.99,
                "EUR" to 59.99,
                "GBP" to 49.99,
                "CDF" to 160000.0,
                "ZAR" to 1100.0,
                "NGN" to 89000.0,
                "XOF" to 39500.0,
                "XAF" to 39500.0
            ),
            tag = "Économique",
            discountPercent = 33
        ),
        SubscriptionPlan(
            id = "plan_1y",
            durationTitle = "1 An VIP Élite",
            durationDays = 365,
            prices = mapOf(
                "USD" to 99.99,
                "EUR" to 99.99,
                "GBP" to 84.99,
                "CDF" to 270000.0,
                "ZAR" to 1850.0,
                "NGN" to 150000.0,
                "XOF" to 65000.0,
                "XAF" to 65000.0
            ),
            tag = "Meilleure Offre",
            discountPercent = 45
        )
    )
}
