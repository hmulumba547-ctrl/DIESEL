package com.example.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material.icons.outlined.Search
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.model.*
import com.example.ui.components.*
import com.example.ui.theme.*
import com.example.util.LocalizationManager

@Composable
fun HomeScreen(
    matches: List<FootballMatch>,
    isPremium: Boolean,
    lang: String,
    onMatchClick: (FootballMatch) -> Unit,
    onFavoriteToggle: (String) -> Unit,
    onNavigate: (String) -> Unit,
    onSearchClick: () -> Unit
) {
    val liveMatches = matches.filter { it.status == MatchStatus.LIVE }
    val featuredMatches = matches.filter { it.isFeatured }
    var selectedFilter by remember { mutableStateOf("all") }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(DieselDarkBackground),
        contentPadding = PaddingValues(bottom = 90.dp)
    ) {
        // Quick Search Trigger Header
        item {
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(12.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 10.dp)
                    .clickable { onSearchClick() }
            ) {
                Row(
                    modifier = Modifier.padding(horizontal = 14.dp, vertical = 12.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(
                        imageVector = Icons.Outlined.Search,
                        contentDescription = "Search",
                        tint = DieselTextSecondary,
                        modifier = Modifier.size(20.dp)
                    )
                    Spacer(modifier = Modifier.width(10.dp))
                    Text(
                        text = "Rechercher un match, une équipe (ex: Real Madrid, PSG)...",
                        color = DieselTextMuted,
                        fontSize = 13.sp
                    )
                }
            }
        }

        // Live Matches Ticker Section (if any live)
        if (liveMatches.isNotEmpty()) {
            item {
                Column(modifier = Modifier.padding(vertical = 6.dp)) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 16.dp, vertical = 6.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Box(
                                modifier = Modifier
                                    .size(8.dp)
                                    .clip(CircleShape)
                                    .background(DieselAccentRed)
                            )
                            Spacer(modifier = Modifier.width(6.dp))
                            Text(
                                text = LocalizationManager.getTranslation("live_matches", lang),
                                color = DieselTextPrimary,
                                fontWeight = FontWeight.Black,
                                fontSize = 16.sp
                            )
                        }

                        Text(
                            text = "Voir le Centre Live ➔",
                            color = DieselAccentCyan,
                            fontSize = 12.sp,
                            fontWeight = FontWeight.Bold,
                            modifier = Modifier.clickable { onNavigate("live") }
                        )
                    }

                    LazyRow(
                        contentPadding = PaddingValues(horizontal = 16.dp),
                        horizontalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        items(liveMatches) { match ->
                            LiveMatchMiniCard(
                                match = match,
                                onClick = { onMatchClick(match) }
                            )
                        }
                    }
                }
            }
        }

        // DIESEL ✖ Intelligence Hero Spotlight
        item {
            Surface(
                color = DieselSurfaceDark,
                shape = RoundedCornerShape(16.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorderBright),
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 10.dp)
            ) {
                Column(
                    modifier = Modifier
                        .background(
                            Brush.verticalGradient(
                                colors = listOf(DieselCardBgElevated, DieselCardBg)
                            )
                        )
                        .padding(16.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(4.dp))
                                    .background(DieselAccentGold)
                                    .padding(horizontal = 6.dp, vertical = 2.dp)
                            ) {
                                Text(
                                    text = "MOTEUR DIESEL ✖",
                                    color = DieselDarkBackground,
                                    fontSize = 10.sp,
                                    fontWeight = FontWeight.Black
                                )
                            }
                            Spacer(modifier = Modifier.width(8.dp))
                            Text(
                                text = "Analyse Multi-Dimensionnelle",
                                color = DieselTextSecondary,
                                fontSize = 11.sp,
                                fontWeight = FontWeight.SemiBold
                            )
                        }
                        Text(
                            text = "30 MATCHS",
                            color = DieselAccentCyan,
                            fontSize = 10.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }

                    Spacer(modifier = Modifier.height(10.dp))
                    Text(
                        text = "Statistiques réelles, H2H, 1ère Mi-temps, Value Bet & Détection d'anomalies de cotes.",
                        color = DieselTextPrimary,
                        fontSize = 13.sp,
                        fontWeight = FontWeight.Medium,
                        lineHeight = 18.sp
                    )

                    Spacer(modifier = Modifier.height(12.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        QuickStatItem("30 Matchs", "Forme & Buts", Icons.Default.BarChart)
                        QuickStatItem("1ère Mi-temps", "Scores Fréquents", Icons.Default.Timer)
                        QuickStatItem("Value Bet", "Probabilités", Icons.Default.TrendingUp)
                        QuickStatItem("Joueurs", "Impact Blessures", Icons.Default.Groups)
                    }
                }
            }
        }

        // Filter Chips Row (Tous, Populaires, Ligues Majeures)
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 8.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                FilterTabChip("Tous", selectedFilter == "all") { selectedFilter = "all" }
                FilterTabChip("⭐ Top Analyses", selectedFilter == "featured") { selectedFilter = "featured" }
                FilterTabChip("🇪🇺 Ligue des Champions", selectedFilter == "ucl") { selectedFilter = "ucl" }
                FilterTabChip("🇫🇷 Ligue 1", selectedFilter == "l1") { selectedFilter = "l1" }
            }
        }

        // Section Title: Matchs du jour / Top Analyses
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(start = 16.dp, end = 16.dp, top = 10.dp, bottom = 8.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = LocalizationManager.getTranslation("today_matches", lang),
                    color = DieselTextPrimary,
                    fontWeight = FontWeight.Black,
                    fontSize = 16.sp
                )
                Text(
                    text = "${matches.size} matchs analysés",
                    color = DieselTextMuted,
                    fontSize = 11.sp
                )
            }
        }

        // Matches List
        val filteredList = when (selectedFilter) {
            "featured" -> matches.filter { it.isFeatured }
            "ucl" -> matches.filter { it.league.id == "ucl" }
            "l1" -> matches.filter { it.league.id == "l1" }
            else -> matches
        }

        items(filteredList) { match ->
            MatchSummaryCard(
                match = match,
                onClick = { onMatchClick(match) },
                onFavoriteToggle = { onFavoriteToggle(match.id) },
                isFavorite = match.isUserFavorite,
                modifier = Modifier.padding(horizontal = 16.dp, vertical = 6.dp)
            )
        }

        // Premium Promo Card (if not premium)
        if (!isPremium) {
            item {
                Surface(
                    color = DieselCardBgElevated,
                    shape = RoundedCornerShape(14.dp),
                    border = androidx.compose.foundation.BorderStroke(1.dp, DieselAccentGold),
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(16.dp)
                        .clickable { onNavigate("premium") }
                ) {
                    Row(
                        modifier = Modifier.padding(16.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Icon(
                                    imageVector = Icons.Default.Stars,
                                    contentDescription = null,
                                    tint = DieselAccentGold,
                                    modifier = Modifier.size(18.dp)
                                )
                                Spacer(modifier = Modifier.width(6.dp))
                                Text(
                                    text = "PASSER À DIESEL ✖ VIP",
                                    color = DieselAccentGold,
                                    fontWeight = FontWeight.Black,
                                    fontSize = 14.sp
                                )
                            }
                            Spacer(modifier = Modifier.height(4.dp))
                            Text(
                                text = "Débloquez l'analyse complète des 30 matchs, les alertes d'anomalies de cotes et le moteur Value Bet.",
                                color = DieselTextSecondary,
                                fontSize = 11.sp,
                                lineHeight = 16.sp
                            )
                        }
                        Spacer(modifier = Modifier.width(12.dp))
                        Button(
                            onClick = { onNavigate("premium") },
                            colors = ButtonDefaults.buttonColors(
                                containerColor = DieselAccentGold,
                                contentColor = DieselDarkBackground
                            ),
                            shape = RoundedCornerShape(8.dp),
                            contentPadding = PaddingValues(horizontal = 12.dp, vertical = 6.dp)
                        ) {
                            Text(
                                text = "Activer",
                                fontWeight = FontWeight.Black,
                                fontSize = 12.sp
                            )
                        }
                    }
                }
            }
        }

        // Statistical Transparency Disclaimer
        item {
            DisclaimerBanner(
                modifier = Modifier.padding(horizontal = 16.dp, vertical = 12.dp),
                lang = lang
            )
        }
    }
}

@Composable
private fun QuickStatItem(title: String, subtitle: String, icon: androidx.compose.ui.graphics.vector.ImageVector) {
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        modifier = Modifier.padding(horizontal = 4.dp)
    ) {
        Box(
            modifier = Modifier
                .size(32.dp)
                .clip(CircleShape)
                .background(DieselBorder),
            contentAlignment = Alignment.Center
        ) {
            Icon(
                imageVector = icon,
                contentDescription = null,
                tint = DieselAccentCyan,
                modifier = Modifier.size(16.dp)
            )
        }
        Spacer(modifier = Modifier.height(4.dp))
        Text(
            text = title,
            color = DieselTextPrimary,
            fontSize = 10.sp,
            fontWeight = FontWeight.Bold
        )
        Text(
            text = subtitle,
            color = DieselTextMuted,
            fontSize = 8.sp
        )
    }
}

@Composable
private fun FilterTabChip(text: String, isSelected: Boolean, onClick: () -> Unit) {
    Surface(
        color = if (isSelected) DieselAccentGold else DieselCardBg,
        shape = RoundedCornerShape(20.dp),
        border = androidx.compose.foundation.BorderStroke(
            1.dp,
            if (isSelected) DieselAccentGold else DieselBorder
        ),
        modifier = Modifier.clickable { onClick() }
    ) {
        Text(
            text = text,
            color = if (isSelected) DieselDarkBackground else DieselTextSecondary,
            fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium,
            fontSize = 11.sp,
            modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp)
        )
    }
}

@Composable
private fun LiveMatchMiniCard(match: FootballMatch, onClick: () -> Unit) {
    Surface(
        color = DieselCardBg,
        shape = RoundedCornerShape(12.dp),
        border = androidx.compose.foundation.BorderStroke(1.dp, DieselAccentRed.copy(alpha = 0.5f)),
        modifier = Modifier
            .width(260.dp)
            .clickable { onClick() }
    ) {
        Column(modifier = Modifier.padding(12.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "${match.league.countryFlag} ${match.league.name}",
                    color = DieselTextMuted,
                    fontSize = 10.sp,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier.weight(1f)
                )
                Surface(
                    color = DieselAccentRed,
                    shape = RoundedCornerShape(4.dp)
                ) {
                    Text(
                        text = "LIVE ${match.liveState?.minute ?: 0}'",
                        color = Color.White,
                        fontSize = 9.sp,
                        fontWeight = FontWeight.Black,
                        modifier = Modifier.padding(horizontal = 4.dp, vertical = 1.dp)
                    )
                }
            }

            Spacer(modifier = Modifier.height(8.dp))

            // Scores
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = match.homeTeam.name,
                        color = DieselTextPrimary,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold,
                        maxLines = 1
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        text = match.awayTeam.name,
                        color = DieselTextPrimary,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold,
                        maxLines = 1
                    )
                }
                Column(horizontalAlignment = Alignment.End) {
                    Text(
                        text = "${match.liveState?.homeScore ?: 0}",
                        color = DieselAccentGold,
                        fontSize = 14.sp,
                        fontWeight = FontWeight.Black
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        text = "${match.liveState?.awayScore ?: 0}",
                        color = DieselAccentGold,
                        fontSize = 14.sp,
                        fontWeight = FontWeight.Black
                    )
                }
            }

            Spacer(modifier = Modifier.height(6.dp))
            HorizontalDivider(color = DieselBorder, thickness = 0.5.dp)
            Spacer(modifier = Modifier.height(6.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text(
                    text = "Poss. ${match.liveState?.possessionHome}% - ${match.liveState?.possessionAway}%",
                    color = DieselTextSecondary,
                    fontSize = 9.sp
                )
                Text(
                    text = "Tirs Cadrés ${match.liveState?.shotsOnTargetHome} - ${match.liveState?.shotsOnTargetAway}",
                    color = DieselAccentCyan,
                    fontSize = 9.sp
                )
            }
        }
    }
}
