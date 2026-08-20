package com.example.ui.screens

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.*
import androidx.compose.material.icons.outlined.StarBorder
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.model.*
import com.example.data.repository.FootballDataProvider
import com.example.ui.components.*
import com.example.ui.theme.*
import com.example.util.LocalizationManager

@Composable
fun MatchDetailScreen(
    match: FootballMatch,
    isPremium: Boolean,
    lang: String,
    onBack: () -> Unit,
    onFavoriteToggle: () -> Unit,
    onNavigatePremium: () -> Unit
) {
    var selectedTab by remember { mutableIntStateOf(0) }

    val tabs = listOf(
        "Synthèse",
        "30 Matchs",
        "Forme & H2H",
        "1ère MT",
        "Scores Fréquents",
        "Joueurs & Absences",
        "Cotes & Value",
        "Classement"
    )

    Scaffold(
        topBar = {
            Surface(
                color = DieselSurfaceDark,
                tonalElevation = 4.dp
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .statusBarsPadding()
                        .padding(horizontal = 8.dp, vertical = 8.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    IconButton(onClick = onBack) {
                        Icon(
                            imageVector = Icons.AutoMirrored.Filled.ArrowBack,
                            contentDescription = "Retour",
                            tint = DieselTextPrimary
                        )
                    }

                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Text(
                            text = "${match.league.countryFlag} ${match.league.name}",
                            color = DieselTextSecondary,
                            fontSize = 11.sp,
                            fontWeight = FontWeight.SemiBold
                        )
                        Text(
                            text = "${match.homeTeam.code} vs ${match.awayTeam.code}",
                            color = DieselTextPrimary,
                            fontWeight = FontWeight.Black,
                            fontSize = 14.sp
                        )
                    }

                    IconButton(onClick = onFavoriteToggle) {
                        Icon(
                            imageVector = if (match.isUserFavorite) Icons.Default.Star else Icons.Outlined.StarBorder,
                            contentDescription = "Favori",
                            tint = if (match.isUserFavorite) DieselAccentGold else DieselTextMuted
                        )
                    }
                }
            }
        },
        containerColor = DieselDarkBackground
    ) { innerPadding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
        ) {
            // Match Hero Banner
            Surface(
                color = DieselSurfaceDark,
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp, vertical = 12.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        // Home Team
                        Column(
                            modifier = Modifier.weight(1f),
                            horizontalAlignment = Alignment.CenterHorizontally
                        ) {
                            TeamCrestView(team = match.homeTeam, size = 48)
                            Spacer(modifier = Modifier.height(6.dp))
                            Text(
                                text = match.homeTeam.name,
                                color = DieselTextPrimary,
                                fontWeight = FontWeight.Bold,
                                fontSize = 13.sp,
                                textAlign = TextAlign.Center
                            )
                        }

                        // Middle Info
                        Column(
                            horizontalAlignment = Alignment.CenterHorizontally,
                            modifier = Modifier.padding(horizontal = 8.dp)
                        ) {
                            if (match.status == MatchStatus.LIVE && match.liveState != null) {
                                Surface(
                                    color = DieselAccentRed,
                                    shape = RoundedCornerShape(6.dp)
                                ) {
                                    Text(
                                        text = "LIVE ${match.liveState.minute}'",
                                        color = Color.White,
                                        fontSize = 10.sp,
                                        fontWeight = FontWeight.Black,
                                        modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                                    )
                                }
                                Spacer(modifier = Modifier.height(4.dp))
                                Text(
                                    text = "${match.liveState.homeScore} - ${match.liveState.awayScore}",
                                    color = DieselAccentGold,
                                    fontSize = 28.sp,
                                    fontWeight = FontWeight.Black
                                )
                            } else {
                                Text(
                                    text = match.matchDateTime,
                                    color = DieselAccentCyan,
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 12.sp
                                )
                                Spacer(modifier = Modifier.height(2.dp))
                                Text(
                                    text = "VS",
                                    color = DieselTextMuted,
                                    fontSize = 16.sp,
                                    fontWeight = FontWeight.Black
                                )
                            }
                        }

                        // Away Team
                        Column(
                            modifier = Modifier.weight(1f),
                            horizontalAlignment = Alignment.CenterHorizontally
                        ) {
                            TeamCrestView(team = match.awayTeam, size = 48)
                            Spacer(modifier = Modifier.height(6.dp))
                            Text(
                                text = match.awayTeam.name,
                                color = DieselTextPrimary,
                                fontWeight = FontWeight.Bold,
                                fontSize = 13.sp,
                                textAlign = TextAlign.Center
                            )
                        }
                    }
                }
            }

            // Scrollable Category Tabs
            LazyRow(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(DieselSurfaceDark)
                    .padding(vertical = 6.dp, horizontal = 8.dp),
                horizontalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                items(tabs.indices.toList()) { idx ->
                    val isSelected = selectedTab == idx
                    Surface(
                        color = if (isSelected) DieselAccentGold else DieselCardBg,
                        shape = RoundedCornerShape(8.dp),
                        border = androidx.compose.foundation.BorderStroke(
                            1.dp,
                            if (isSelected) DieselAccentGold else DieselBorder
                        ),
                        modifier = Modifier.clickable { selectedTab = idx }
                    ) {
                        Text(
                            text = tabs[idx],
                            color = if (isSelected) DieselDarkBackground else DieselTextSecondary,
                            fontWeight = if (isSelected) FontWeight.Black else FontWeight.Medium,
                            fontSize = 11.sp,
                            modifier = Modifier.padding(horizontal = 12.dp, vertical = 7.dp)
                        )
                    }
                }
            }

            HorizontalDivider(color = DieselBorder, thickness = 1.dp)

            // Tab Content
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .background(DieselDarkBackground)
            ) {
                when (selectedTab) {
                    0 -> TabOverview(match, isPremium, lang, onNavigatePremium)
                    1 -> TabStats30(match, isPremium, onNavigatePremium)
                    2 -> TabFormAndH2H(match)
                    3 -> TabHalfTime(match)
                    4 -> TabFrequentScores(match)
                    5 -> TabPlayersAndAbsences(match)
                    6 -> TabOddsAndValueBet(match)
                    7 -> TabStandings(match)
                }
            }
        }
    }
}

// -------------------------------------------------------------
// TAB 1: SYNTHÈSE DIESEL ✖
// -------------------------------------------------------------
@Composable
private fun TabOverview(
    match: FootballMatch,
    isPremium: Boolean,
    lang: String,
    onNavigatePremium: () -> Unit
) {
    val synth = match.synthesis
    LazyColumn(
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // Main Recommendation Box
        item {
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(14.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselAccentGold),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(4.dp))
                                .background(DieselAccentGold)
                                .padding(horizontal = 6.dp, vertical = 3.dp)
                        ) {
                            Text(
                                text = "PRONOSTIC PRINCIPAL DIESEL ✖",
                                color = DieselDarkBackground,
                                fontWeight = FontWeight.Black,
                                fontSize = 10.sp
                            )
                        }

                        ConfidenceGauge(score = synth.overallConfidenceScore, label = "Confiance")
                    }

                    Spacer(modifier = Modifier.height(10.dp))
                    Text(
                        text = synth.mainPredictionTitle,
                        color = DieselTextPrimary,
                        fontWeight = FontWeight.Black,
                        fontSize = 18.sp
                    )
                    Text(
                        text = "Marché : ${synth.mainPredictionMarket}",
                        color = DieselTextSecondary,
                        fontSize = 11.sp
                    )

                    Spacer(modifier = Modifier.height(12.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        ScoreProbablePill("Score Probable HT", synth.probableHalfTimeScore)
                        ScoreProbablePill("Score Probable FT", synth.probableFullTimeScore)
                        ScoreProbablePill("Cote Référence", "@${synth.mainPredictionOdds}")
                    }
                }
            }
        }

        // Ratings Radar / Gauges comparison
        item {
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(12.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text(
                        text = "⚖️ COMPARATIF DES INDICES STATISTIQUES",
                        color = DieselTextPrimary,
                        fontWeight = FontWeight.Black,
                        fontSize = 12.sp
                    )
                    Spacer(modifier = Modifier.height(12.dp))

                    StatIndexBar("Indice Forme Récente", synth.formScoreA, synth.formScoreB, match.homeTeam.code, match.awayTeam.code)
                    StatIndexBar("Indice Attaque (xG / Buts)", synth.attackScoreA, synth.attackScoreB, match.homeTeam.code, match.awayTeam.code)
                    StatIndexBar("Indice Défense (Clean Sheets)", synth.defenseScoreA, synth.defenseScoreB, match.homeTeam.code, match.awayTeam.code)
                    StatIndexBar("Indice 1ère Mi-Temps", synth.halfTimeIndex, 100 - synth.halfTimeIndex, match.homeTeam.code, match.awayTeam.code)
                }
            }
        }

        // AI Generated Analytical Narrative
        item {
            Surface(
                color = DieselCardBgElevated,
                shape = RoundedCornerShape(12.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselAccentCyan.copy(alpha = 0.4f)),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(
                            imageVector = Icons.Default.AutoAwesome,
                            contentDescription = null,
                            tint = DieselAccentCyan,
                            modifier = Modifier.size(18.dp)
                        )
                        Spacer(modifier = Modifier.width(8.dp))
                        Text(
                            text = "SYNTHÈSE AUTOMATIQUE DIESEL ✖ (IA)",
                            color = DieselAccentCyan,
                            fontWeight = FontWeight.Black,
                            fontSize = 12.sp
                        )
                    }
                    Spacer(modifier = Modifier.height(10.dp))
                    Text(
                        text = synth.aiAnalyticalSummary,
                        color = DieselTextPrimary,
                        fontSize = 12.sp,
                        lineHeight = 18.sp
                    )
                }
            }
        }

        // Mandatory Disclaimer
        item {
            DisclaimerBanner(lang = lang)
        }
    }
}

// -------------------------------------------------------------
// TAB 2: 30 DERNIERS MATCHS
// -------------------------------------------------------------
@Composable
private fun TabStats30(
    match: FootballMatch,
    isPremium: Boolean,
    onNavigatePremium: () -> Unit
) {
    val h = match.stats30Home
    val a = match.stats30Away

    LazyColumn(
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Text(
                text = "📊 ANALYSE COMPLÈTE SUR LES 30 DERNIERS MATCHS",
                color = DieselTextPrimary,
                fontWeight = FontWeight.Black,
                fontSize = 13.sp
            )
        }

        // Record 30 matches (W/D/L)
        item {
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(12.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        TeamStats30Col(team = match.homeTeam, stats = h)
                        TeamStats30Col(team = match.awayTeam, stats = a)
                    }
                }
            }
        }

        // Over / Under Progress Matrix
        item {
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(12.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text(
                        text = "🎯 TENDANCES OVER / UNDER & BUTS",
                        color = DieselTextPrimary,
                        fontWeight = FontWeight.Black,
                        fontSize = 12.sp
                    )
                    Spacer(modifier = Modifier.height(10.dp))

                    OverUnderStatRow("Over 0.5 Buts", "${h.over05Percent}%", "${a.over05Percent}%", h.over05Percent, a.over05Percent)
                    OverUnderStatRow("Over 1.5 Buts", "${h.over15Percent}%", "${a.over15Percent}%", h.over15Percent, a.over15Percent)
                    OverUnderStatRow("Over 2.5 Buts", "${h.over25Percent}%", "${a.over25Percent}%", h.over25Percent, a.over25Percent)
                    OverUnderStatRow("Over 3.5 Buts", "${h.over35Percent}%", "${a.over35Percent}%", h.over35Percent, a.over35Percent)
                    OverUnderStatRow("BTTS (Les 2 marquent)", "${h.bttsPercent}%", "${a.bttsPercent}%", h.bttsPercent, a.bttsPercent)
                    OverUnderStatRow("Clean Sheets (Cage inviolée)", "${h.cleanSheetPercent}%", "${a.cleanSheetPercent}%", h.cleanSheetPercent, a.cleanSheetPercent)
                    OverUnderStatRow("Matchs Sans Marquer", "${h.failedToScorePercent}%", "${a.failedToScorePercent}%", h.failedToScorePercent, a.failedToScorePercent)
                    OverUnderStatRow("Premier But Marqué", "${h.firstGoalScoredPercent}%", "${a.firstGoalScoredPercent}%", h.firstGoalScoredPercent, a.firstGoalScoredPercent)
                }
            }
        }

        // Goal Averages
        item {
            Surface(
                color = DieselCardBgElevated,
                shape = RoundedCornerShape(12.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text(
                        text = "⚽ MOYENNES DE BUTS PAR MATCH",
                        color = DieselTextPrimary,
                        fontWeight = FontWeight.Black,
                        fontSize = 12.sp
                    )
                    Spacer(modifier = Modifier.height(8.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        GoalAvgBox("${match.homeTeam.code} Marqué", "${h.avgGoalsScored}", DieselAccentGreen)
                        GoalAvgBox("${match.homeTeam.code} Encaissé", "${h.avgGoalsConceded}", DieselAccentRed)
                        GoalAvgBox("${match.awayTeam.code} Marqué", "${a.avgGoalsScored}", DieselAccentGreen)
                        GoalAvgBox("${match.awayTeam.code} Encaissé", "${a.avgGoalsConceded}", DieselAccentRed)
                    }
                }
            }
        }
    }
}

// -------------------------------------------------------------
// TAB 3: FORME & H2H
// -------------------------------------------------------------
@Composable
private fun TabFormAndH2H(match: FootballMatch) {
    val h2h = match.h2h
    LazyColumn(
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // Form Breakdown
        item {
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(12.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text(
                        text = "🔥 FORME RÉCENTE DES ÉQUIPES",
                        color = DieselTextPrimary,
                        fontWeight = FontWeight.Black,
                        fontSize = 12.sp
                    )
                    Spacer(modifier = Modifier.height(10.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(text = match.homeTeam.name, color = DieselTextPrimary, fontWeight = FontWeight.Bold, fontSize = 13.sp)
                        FormStreakChips(results = match.formHome.last5.map { it.result })
                    }
                    Spacer(modifier = Modifier.height(8.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(text = match.awayTeam.name, color = DieselTextPrimary, fontWeight = FontWeight.Bold, fontSize = 13.sp)
                        FormStreakChips(results = match.formAway.last5.map { it.result })
                    }
                }
            }
        }

        // H2H Summary Box
        item {
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(12.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text(
                        text = "⚔️ CONFRONTATIONS DIRECTES (H2H - ${h2h.totalMatches} MATCHS)",
                        color = DieselTextPrimary,
                        fontWeight = FontWeight.Black,
                        fontSize = 12.sp
                    )
                    Spacer(modifier = Modifier.height(12.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        H2HCountBox("${match.homeTeam.code}", "${h2h.teamAWins} Vict.", DieselAccentGreen)
                        H2HCountBox("Nuls", "${h2h.draws} Nuls", DieselAccentYellow)
                        H2HCountBox("${match.awayTeam.code}", "${h2h.teamBWins} Vict.", DieselAccentCyan)
                    }

                    Spacer(modifier = Modifier.height(12.dp))
                    HorizontalDivider(color = DieselBorder, thickness = 0.5.dp)
                    Spacer(modifier = Modifier.height(10.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(text = "H2H Over 2.5 : ${h2h.over25Percent}%", color = DieselTextSecondary, fontSize = 11.sp)
                        Text(text = "H2H BTTS : ${h2h.bttsPercent}%", color = DieselTextSecondary, fontSize = 11.sp)
                        Text(text = "Buts : ${h2h.teamAGoals}-${h2h.teamBGoals}", color = DieselAccentGold, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                    }
                }
            }
        }

        // Past H2H Clashes
        item {
            Text(
                text = "Dernières Rencontres Directes :",
                color = DieselTextPrimary,
                fontWeight = FontWeight.Bold,
                fontSize = 12.sp
            )
        }

        items(h2h.recentClashes) { clash ->
            Surface(
                color = DieselCardBgElevated,
                shape = RoundedCornerShape(8.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier.padding(10.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column {
                        Text(text = "${clash.date} • ${clash.competition}", color = DieselTextMuted, fontSize = 10.sp)
                        Text(text = "${match.homeTeam.code} vs ${match.awayTeam.code}", color = DieselTextPrimary, fontWeight = FontWeight.Bold, fontSize = 12.sp)
                    }
                    Surface(
                        color = DieselBorder,
                        shape = RoundedCornerShape(6.dp)
                    ) {
                        Text(
                            text = "${clash.homeScore} - ${clash.awayScore} (HT: ${clash.htScore})",
                            color = DieselAccentGold,
                            fontWeight = FontWeight.Black,
                            fontSize = 12.sp,
                            modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
                        )
                    }
                }
            }
        }
    }
}

// -------------------------------------------------------------
// TAB 4: 1ÈRE MI-TEMPS
// -------------------------------------------------------------
@Composable
private fun TabHalfTime(match: FootballMatch) {
    val ht = match.halfTimeStats
    LazyColumn(
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(14.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselAccentGold),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Text(
                        text = "⏱️ ANALYSE STATISTIQUE 1ÈRE MI-TEMPS",
                        color = DieselAccentGold,
                        fontWeight = FontWeight.Black,
                        fontSize = 12.sp
                    )
                    Spacer(modifier = Modifier.height(10.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column {
                            Text(text = "Score HT le plus probable :", color = DieselTextSecondary, fontSize = 11.sp)
                            Text(
                                text = "HT : ${ht.mostProbableScore}",
                                color = DieselAccentGold,
                                fontWeight = FontWeight.Black,
                                fontSize = 24.sp
                            )
                        }
                        ConfidenceGauge(score = ht.htConfidenceScore, label = "Confiance HT")
                    }

                    Spacer(modifier = Modifier.height(12.dp))
                    Text(
                        text = "Moyenne de buts en 1ère MT : ${ht.avgGoalsFirstHalf} but(s)",
                        color = DieselTextPrimary,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.SemiBold
                    )
                    Text(
                        text = "Matchs avec au moins 1 but HT : ${ht.over05HtPercent}%",
                        color = DieselAccentCyan,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold
                    )
                }
            }
        }

        // Frequent Half-Time Scores Grid
        item {
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(12.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text(
                        text = "PROBABILITÉS DES SCORES EXACTS HT",
                        color = DieselTextPrimary,
                        fontWeight = FontWeight.Black,
                        fontSize = 12.sp
                    )
                    Spacer(modifier = Modifier.height(10.dp))

                    ScoreFreqRow("0 - 0 à la pause", "${ht.score00Percent}%", ht.score00Percent)
                    ScoreFreqRow("1 - 0 à la pause", "${ht.score10Percent}%", ht.score10Percent)
                    ScoreFreqRow("0 - 1 à la pause", "${ht.score01Percent}%", ht.score01Percent)
                    ScoreFreqRow("1 - 1 à la pause", "${ht.score11Percent}%", ht.score11Percent)
                    ScoreFreqRow("2 - 0 à la pause", "${ht.score20Percent}%", ht.score20Percent)
                    ScoreFreqRow("0 - 2 à la pause", "${ht.score02Percent}%", ht.score02Percent)
                }
            }
        }
    }
}

// -------------------------------------------------------------
// TAB 5: SCORES FRÉQUENTS
// -------------------------------------------------------------
@Composable
private fun TabFrequentScores(match: FootballMatch) {
    val fs = match.frequentScores
    LazyColumn(
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Text(
                text = "🎲 SCORES LES PLUS FRÉQUENTS CALCULÉS (HISTORIQUE RÉEL)",
                color = DieselTextPrimary,
                fontWeight = FontWeight.Black,
                fontSize = 12.sp
            )
        }

        // Overall Top Scores
        item {
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(12.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text(
                        text = "Top Scores Généraux",
                        color = DieselAccentGold,
                        fontWeight = FontWeight.Black,
                        fontSize = 13.sp
                    )
                    Spacer(modifier = Modifier.height(8.dp))
                    fs.overallTopScores.forEach { sp ->
                        ScoreFreqRow("Score ${sp.score}", "${sp.percentage}% (${sp.count}/${sp.sampleSize})", sp.percentage)
                    }
                }
            }
        }

        // Home / Away Split Scores
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Surface(
                    color = DieselCardBg,
                    shape = RoundedCornerShape(12.dp),
                    border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                    modifier = Modifier.weight(1f)
                ) {
                    Column(modifier = Modifier.padding(12.dp)) {
                        Text(text = "${match.homeTeam.code} Domicile", color = DieselAccentGreen, fontWeight = FontWeight.Bold, fontSize = 11.sp)
                        Spacer(modifier = Modifier.height(6.dp))
                        fs.homeOnlyScores.forEach { sp ->
                            Text(text = "${sp.score} : ${sp.percentage}%", color = DieselTextPrimary, fontSize = 11.sp)
                        }
                    }
                }

                Surface(
                    color = DieselCardBg,
                    shape = RoundedCornerShape(12.dp),
                    border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                    modifier = Modifier.weight(1f)
                ) {
                    Column(modifier = Modifier.padding(12.dp)) {
                        Text(text = "${match.awayTeam.code} Extérieur", color = DieselAccentCyan, fontWeight = FontWeight.Bold, fontSize = 11.sp)
                        Spacer(modifier = Modifier.height(6.dp))
                        fs.awayOnlyScores.forEach { sp ->
                            Text(text = "${sp.score} : ${sp.percentage}%", color = DieselTextPrimary, fontSize = 11.sp)
                        }
                    }
                }
            }
        }
    }
}

// -------------------------------------------------------------
// TAB 6: JOUEURS & ABSENCES
// -------------------------------------------------------------
@Composable
private fun TabPlayersAndAbsences(match: FootballMatch) {
    LazyColumn(
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // Absences Section
        item {
            Text(
                text = "⚠️ ABSENCES & IMPACT TACTIQUE CALCULÉ",
                color = DieselAccentRed,
                fontWeight = FontWeight.Black,
                fontSize = 12.sp
            )
        }

        val allAbsences = match.homeAbsences + match.awayAbsences
        if (allAbsences.isEmpty()) {
            item {
                Text(text = "Aucune absence majeure signalée.", color = DieselTextSecondary, fontSize = 12.sp)
            }
        } else {
            items(allAbsences) { abs ->
                Surface(
                    color = DieselCardBg,
                    shape = RoundedCornerShape(10.dp),
                    border = androidx.compose.foundation.BorderStroke(1.dp, DieselAccentRed.copy(alpha = 0.4f)),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(12.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Text(text = abs.playerName, color = DieselTextPrimary, fontWeight = FontWeight.Black, fontSize = 13.sp)
                            Surface(
                                color = DieselAccentRed.copy(alpha = 0.15f),
                                shape = RoundedCornerShape(4.dp)
                            ) {
                                Text(
                                    text = abs.importance,
                                    color = DieselAccentRed,
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 10.sp,
                                    modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                                )
                            }
                        }
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(text = "Motif : ${abs.reason} • Retour prévu : ${abs.expectedReturn}", color = DieselTextSecondary, fontSize = 11.sp)
                        Text(text = "Impact statistique : ${abs.tacticalImpactDescription}", color = DieselAccentYellow, fontSize = 11.sp, fontWeight = FontWeight.SemiBold)
                    }
                }
            }
        }

        // Key Players
        item {
            Text(
                text = "⭐ JOUEURS CLÉS & MÉTRIQUES",
                color = DieselAccentGold,
                fontWeight = FontWeight.Black,
                fontSize = 12.sp
            )
        }

        val allPlayers = (match.homePlayers + match.awayPlayers).filter { it.isKeyPlayer }
        items(allPlayers) { player ->
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(10.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier.padding(12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Text(text = "⭐", fontSize = 12.sp)
                            Spacer(modifier = Modifier.width(4.dp))
                            Text(text = player.name, color = DieselTextPrimary, fontWeight = FontWeight.Bold, fontSize = 13.sp)
                            Spacer(modifier = Modifier.width(6.dp))
                            Text(text = "(${player.position} #${player.number})", color = DieselTextMuted, fontSize = 11.sp)
                        }
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            text = "${player.goals} buts • ${player.assists} passes • ${player.matches} matchs (${player.minutesPlayed}')",
                            color = DieselTextSecondary,
                            fontSize = 11.sp
                        )
                    }
                    Surface(
                        color = DieselAccentGold,
                        shape = RoundedCornerShape(6.dp)
                    ) {
                        Text(
                            text = "${player.rating}",
                            color = DieselDarkBackground,
                            fontWeight = FontWeight.Black,
                            fontSize = 12.sp,
                            modifier = Modifier.padding(horizontal = 6.dp, vertical = 3.dp)
                        )
                    }
                }
            }
        }
    }
}

// -------------------------------------------------------------
// TAB 7: COTES & VALUE BET
// -------------------------------------------------------------
@Composable
private fun TabOddsAndValueBet(match: FootballMatch) {
    LazyColumn(
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // Value Bet Engine Highlight
        item {
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(14.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselAccentGreen),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "💎 MOTEUR VALUE BET DIESEL ✖",
                            color = DieselAccentGreen,
                            fontWeight = FontWeight.Black,
                            fontSize = 12.sp
                        )
                        Text(
                            text = "Formule : (P × Cote) - 1",
                            color = DieselTextMuted,
                            fontSize = 10.sp
                        )
                    }
                    Spacer(modifier = Modifier.height(10.dp))
                    Text(
                        text = "Détection d'anomalies de cotes par comparaison entre probabilité estimée par les données historiques et probabilité implicite du bookmaker.",
                        color = DieselTextSecondary,
                        fontSize = 11.sp,
                        lineHeight = 16.sp
                    )
                }
            }
        }

        // Value Bets Cards
        items(match.valueBets) { vb ->
            Surface(
                color = DieselCardBgElevated,
                shape = RoundedCornerShape(10.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(12.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(text = vb.selection, color = DieselTextPrimary, fontWeight = FontWeight.Black, fontSize = 13.sp)
                        ValueBetBadge(valuePercent = vb.edgeValuePercent)
                    }
                    Spacer(modifier = Modifier.height(6.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(text = "Cote : @${vb.currentOdds}", color = DieselAccentGold, fontWeight = FontWeight.Bold, fontSize = 11.sp)
                        Text(text = "Prob. Implicite : ${vb.impliedProbabilityPercent}%", color = DieselTextMuted, fontSize = 11.sp)
                        Text(text = "Prob. Estimée : ${vb.dataEstimatedProbabilityPercent}%", color = DieselAccentGreen, fontWeight = FontWeight.Bold, fontSize = 11.sp)
                    }
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(text = vb.explanation, color = DieselTextSecondary, fontSize = 11.sp, lineHeight = 15.sp)
                }
            }
        }

        // Odds Variation Table
        item {
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(12.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text(
                        text = "📈 ÉVOLUTION & VARIATION DES COTES",
                        color = DieselTextPrimary,
                        fontWeight = FontWeight.Black,
                        fontSize = 12.sp
                    )
                    Spacer(modifier = Modifier.height(10.dp))

                    match.odds.forEach { odd ->
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 4.dp),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(text = odd.selection, color = DieselTextPrimary, fontSize = 11.sp, modifier = Modifier.weight(1f))
                            Text(text = "${odd.previousOdds} ➔ ${odd.currentOdds}", color = DieselAccentGold, fontWeight = FontWeight.Bold, fontSize = 11.sp)
                            Spacer(modifier = Modifier.width(8.dp))
                            Surface(
                                color = if (odd.variationPercent < 0) DieselAccentRed.copy(alpha = 0.2f) else DieselAccentGreen.copy(alpha = 0.2f),
                                shape = RoundedCornerShape(4.dp)
                            ) {
                                Text(
                                    text = "${if (odd.variationPercent > 0) "+" else ""}${odd.variationPercent}%",
                                    color = if (odd.variationPercent < 0) DieselAccentRed else DieselAccentGreen,
                                    fontSize = 10.sp,
                                    fontWeight = FontWeight.Bold,
                                    modifier = Modifier.padding(horizontal = 4.dp, vertical = 2.dp)
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

// -------------------------------------------------------------
// TAB 8: CLASSEMENT
// -------------------------------------------------------------
@Composable
private fun TabStandings(match: FootballMatch) {
    val standings = FootballDataProvider.getStandingsForLeague(match.league.id)
    LazyColumn(
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        item {
            Text(
                text = "🏆 CLASSEMENT OFFICIEL — ${match.league.name}",
                color = DieselTextPrimary,
                fontWeight = FontWeight.Black,
                fontSize = 12.sp
            )
        }

        items(standings) { item ->
            val isCurrentHome = item.team.id == match.homeTeam.id
            val isCurrentAway = item.team.id == match.awayTeam.id
            val isHighlighted = isCurrentHome || isCurrentAway

            Surface(
                color = if (isHighlighted) DieselCardBgElevated else DieselCardBg,
                shape = RoundedCornerShape(8.dp),
                border = androidx.compose.foundation.BorderStroke(
                    1.dp,
                    if (isCurrentHome) DieselAccentGold else if (isCurrentAway) DieselAccentCyan else DieselBorder
                ),
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 10.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(
                            text = "${item.position}",
                            color = if (isHighlighted) DieselAccentGold else DieselTextSecondary,
                            fontWeight = FontWeight.Black,
                            fontSize = 12.sp,
                            modifier = Modifier.width(20.dp)
                        )
                        Spacer(modifier = Modifier.width(6.dp))
                        Text(
                            text = item.team.name,
                            color = DieselTextPrimary,
                            fontWeight = if (isHighlighted) FontWeight.Black else FontWeight.Bold,
                            fontSize = 12.sp
                        )
                    }

                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(text = "J: ${item.played}", color = DieselTextMuted, fontSize = 11.sp, modifier = Modifier.width(36.dp))
                        Text(text = "Diff: ${item.goalDifference}", color = DieselTextSecondary, fontSize = 11.sp, modifier = Modifier.width(48.dp))
                        Text(
                            text = "${item.points} pts",
                            color = DieselAccentGold,
                            fontWeight = FontWeight.Black,
                            fontSize = 12.sp,
                            modifier = Modifier.width(48.dp)
                        )
                    }
                }
            }
        }
    }
}

// -------------------------------------------------------------
// HELPER COMPOSABLES
// -------------------------------------------------------------
@Composable
private fun ScoreProbablePill(label: String, value: String) {
    Surface(
        color = DieselCardBgElevated,
        shape = RoundedCornerShape(8.dp),
        border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder)
    ) {
        Column(modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp)) {
            Text(text = label, color = DieselTextMuted, fontSize = 9.sp)
            Text(text = value, color = DieselAccentGold, fontWeight = FontWeight.Black, fontSize = 13.sp)
        }
    }
}

@Composable
private fun StatIndexBar(
    title: String,
    scoreA: Int,
    scoreB: Int,
    codeA: String,
    codeB: String
) {
    Column(modifier = Modifier.padding(vertical = 5.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text(text = "$codeA : $scoreA/100", color = DieselAccentGold, fontSize = 11.sp, fontWeight = FontWeight.Bold)
            Text(text = title, color = DieselTextSecondary, fontSize = 11.sp)
            Text(text = "$codeB : $scoreB/100", color = DieselAccentCyan, fontSize = 11.sp, fontWeight = FontWeight.Bold)
        }
        Spacer(modifier = Modifier.height(4.dp))
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(6.dp)
                .clip(RoundedCornerShape(3.dp))
                .background(DieselBorder)
        ) {
            val ratio = (scoreA.toFloat() / (scoreA + scoreB).coerceAtLeast(1).toFloat()).coerceIn(0.1f, 0.9f)
            Box(
                modifier = Modifier
                    .weight(ratio)
                    .fillMaxHeight()
                    .background(DieselAccentGold)
            )
            Box(
                modifier = Modifier
                    .weight(1f - ratio)
                    .fillMaxHeight()
                    .background(DieselAccentCyan)
            )
        }
    }
}

@Composable
private fun TeamStats30Col(team: Team, stats: Stats30) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        TeamCrestView(team = team, size = 32)
        Spacer(modifier = Modifier.height(4.dp))
        Text(text = team.name, color = DieselTextPrimary, fontWeight = FontWeight.Bold, fontSize = 12.sp)
        Spacer(modifier = Modifier.height(6.dp))
        Text(
            text = "${stats.wins}V  ${stats.draws}N  ${stats.losses}D",
            color = DieselAccentGold,
            fontWeight = FontWeight.Black,
            fontSize = 13.sp
        )
        Text(
            text = "${stats.winRatePercent.toInt()}% de victoires",
            color = DieselAccentGreen,
            fontWeight = FontWeight.Bold,
            fontSize = 11.sp
        )
        Text(
            text = "${stats.goalsScored} buts marqués / ${stats.goalsConceded} enc.",
            color = DieselTextMuted,
            fontSize = 10.sp
        )
    }
}

@Composable
private fun OverUnderStatRow(
    title: String,
    valA: String,
    valB: String,
    pA: Double,
    pB: Double
) {
    Column(modifier = Modifier.padding(vertical = 4.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text(text = valA, color = DieselAccentGold, fontWeight = FontWeight.Bold, fontSize = 11.sp)
            Text(text = title, color = DieselTextSecondary, fontSize = 11.sp)
            Text(text = valB, color = DieselAccentCyan, fontWeight = FontWeight.Bold, fontSize = 11.sp)
        }
        Spacer(modifier = Modifier.height(3.dp))
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(4.dp)
                .clip(RoundedCornerShape(2.dp))
                .background(DieselBorder)
        ) {
            val sum = (pA + pB).coerceAtLeast(1.0).toFloat()
            val rA = (pA.toFloat() / sum).coerceIn(0.1f, 0.9f)
            Box(
                modifier = Modifier
                    .weight(rA)
                    .fillMaxHeight()
                    .background(DieselAccentGold)
            )
            Box(
                modifier = Modifier
                    .weight(1f - rA)
                    .fillMaxHeight()
                    .background(DieselAccentCyan)
            )
        }
    }
}

@Composable
private fun GoalAvgBox(label: String, value: String, color: Color) {
    Surface(
        color = DieselCardBg,
        shape = RoundedCornerShape(6.dp),
        border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder)
    ) {
        Column(modifier = Modifier.padding(horizontal = 8.dp, vertical = 6.dp)) {
            Text(text = label, color = DieselTextMuted, fontSize = 9.sp)
            Text(text = value, color = color, fontWeight = FontWeight.Black, fontSize = 13.sp)
        }
    }
}

@Composable
private fun H2HCountBox(label: String, value: String, color: Color) {
    Surface(
        color = DieselCardBgElevated,
        shape = RoundedCornerShape(8.dp),
        border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder)
    ) {
        Column(
            modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text(text = label, color = DieselTextSecondary, fontSize = 10.sp)
            Text(text = value, color = color, fontWeight = FontWeight.Black, fontSize = 13.sp)
        }
    }
}

@Composable
private fun ScoreFreqRow(title: String, value: String, percentage: Double) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 4.dp),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Text(text = title, color = DieselTextPrimary, fontSize = 12.sp)
        Surface(
            color = DieselCardBgElevated,
            shape = RoundedCornerShape(4.dp)
        ) {
            Text(
                text = value,
                color = if (percentage > 20.0) DieselAccentGold else DieselTextSecondary,
                fontWeight = FontWeight.Bold,
                fontSize = 11.sp,
                modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
            )
        }
    }
}
