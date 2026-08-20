package com.example.ui.components

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.*
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.model.*
import com.example.ui.theme.*
import com.example.util.LocalizationManager

@Composable
fun DieselLogo(
    modifier: Modifier = Modifier,
    size: Int = 22,
    showSubtitle: Boolean = false
) {
    Row(
        modifier = modifier,
        verticalAlignment = Alignment.CenterVertically
    ) {
        // High-Tech Stylized Diamond/Cross Badge
        Box(
            modifier = Modifier
                .size((size * 1.35).dp)
                .clip(RoundedCornerShape(6.dp))
                .background(
                    Brush.linearGradient(
                        colors = listOf(DieselAccentGold, DieselAccentOrange)
                    )
                ),
            contentAlignment = Alignment.Center
        ) {
            Text(
                text = "✖",
                color = DieselDarkBackground,
                fontWeight = FontWeight.Black,
                fontSize = (size * 0.95).sp
            )
        }
        Spacer(modifier = Modifier.width(8.dp))
        Column {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(
                    text = "DIESEL",
                    color = DieselTextPrimary,
                    fontWeight = FontWeight.Black,
                    fontSize = size.sp,
                    letterSpacing = 1.5.sp
                )
                Spacer(modifier = Modifier.width(4.dp))
                Text(
                    text = "✖",
                    color = DieselAccentGold,
                    fontWeight = FontWeight.Black,
                    fontSize = size.sp
                )
            }
            if (showSubtitle) {
                Text(
                    text = "FOOTBALL INTELLIGENCE",
                    color = DieselAccentCyan,
                    fontSize = 8.sp,
                    fontWeight = FontWeight.Bold,
                    letterSpacing = 1.sp
                )
            }
        }
    }
}

@Composable
fun DieselTopBar(
    title: String? = null,
    isPremium: Boolean = true,
    alertCount: Int = 3,
    onSearchClick: () -> Unit = {},
    onAlertsClick: () -> Unit = {},
    onPremiumClick: () -> Unit = {},
    onAdminClick: () -> Unit = {}
) {
    Surface(
        color = DieselSurfaceDark,
        tonalElevation = 4.dp,
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .statusBarsPadding()
                .padding(horizontal = 16.dp, vertical = 12.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            if (title == null) {
                DieselLogo(showSubtitle = true)
            } else {
                Text(
                    text = title,
                    color = DieselTextPrimary,
                    fontWeight = FontWeight.Bold,
                    fontSize = 18.sp,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }

            Row(verticalAlignment = Alignment.CenterVertically) {
                // Admin Button
                IconButton(
                    onClick = onAdminClick,
                    modifier = Modifier.size(36.dp)
                ) {
                    Icon(
                        imageVector = Icons.Default.AdminPanelSettings,
                        contentDescription = "Admin",
                        tint = DieselTextSecondary,
                        modifier = Modifier.size(20.dp)
                    )
                }

                // Search
                IconButton(
                    onClick = onSearchClick,
                    modifier = Modifier.size(36.dp)
                ) {
                    Icon(
                        imageVector = Icons.Default.Search,
                        contentDescription = "Search",
                        tint = DieselTextPrimary,
                        modifier = Modifier.size(20.dp)
                    )
                }

                // Alerts with Badge
                Box(contentAlignment = Alignment.TopEnd) {
                    IconButton(
                        onClick = onAlertsClick,
                        modifier = Modifier.size(36.dp)
                    ) {
                        Icon(
                            imageVector = Icons.Default.NotificationsNone,
                            contentDescription = "Notifications",
                            tint = DieselTextPrimary,
                            modifier = Modifier.size(20.dp)
                        )
                    }
                    if (alertCount > 0) {
                        Box(
                            modifier = Modifier
                                .size(14.dp)
                                .clip(CircleShape)
                                .background(DieselAccentRed),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(
                                text = "$alertCount",
                                color = Color.White,
                                fontSize = 9.sp,
                                fontWeight = FontWeight.Bold
                            )
                        }
                    }
                }

                Spacer(modifier = Modifier.width(4.dp))

                // Premium VIP Chip
                Surface(
                    color = if (isPremium) DieselAccentGold else DieselCardBgElevated,
                    shape = RoundedCornerShape(12.dp),
                    modifier = Modifier.clickable { onPremiumClick() }
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Icon(
                            imageVector = if (isPremium) Icons.Default.Stars else Icons.Default.Lock,
                            contentDescription = null,
                            tint = if (isPremium) DieselDarkBackground else DieselAccentGold,
                            modifier = Modifier.size(14.dp)
                        )
                        Spacer(modifier = Modifier.width(4.dp))
                        Text(
                            text = if (isPremium) "VIP PRO" else "PREMIUM",
                            color = if (isPremium) DieselDarkBackground else DieselAccentGold,
                            fontWeight = FontWeight.Black,
                            fontSize = 11.sp
                        )
                    }
                }
            }
        }
    }
}

@Composable
fun DieselBottomNav(
    currentRoute: String,
    onNavigate: (String) -> Unit,
    lang: String = "fr"
) {
    Surface(
        color = DieselSurfaceDark,
        tonalElevation = 8.dp,
        modifier = Modifier
            .fillMaxWidth()
            .border(
                width = 1.dp,
                color = DieselBorder,
                shape = RoundedCornerShape(topStart = 16.dp, topEnd = 16.dp)
            )
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .navigationBarsPadding()
                .padding(vertical = 8.dp),
            horizontalArrangement = Arrangement.SpaceAround,
            verticalAlignment = Alignment.CenterVertically
        ) {
            NavItem(
                icon = Icons.Default.Home,
                label = LocalizationManager.getTranslation("nav_home", lang),
                isSelected = currentRoute == "home",
                onClick = { onNavigate("home") }
            )
            NavItem(
                icon = Icons.Default.SportsSoccer,
                label = LocalizationManager.getTranslation("nav_matches", lang),
                isSelected = currentRoute == "matches",
                onClick = { onNavigate("matches") }
            )
            NavItem(
                icon = Icons.Default.Sensors,
                label = LocalizationManager.getTranslation("nav_live", lang),
                isSelected = currentRoute == "live",
                isLivePill = true,
                onClick = { onNavigate("live") }
            )
            NavItem(
                icon = Icons.Default.Analytics,
                label = LocalizationManager.getTranslation("nav_history", lang),
                isSelected = currentRoute == "history",
                onClick = { onNavigate("history") }
            )
            NavItem(
                icon = Icons.Default.Stars,
                label = LocalizationManager.getTranslation("nav_premium", lang),
                isSelected = currentRoute == "premium",
                isAccent = true,
                onClick = { onNavigate("premium") }
            )
            NavItem(
                icon = Icons.Default.Person,
                label = LocalizationManager.getTranslation("nav_profile", lang),
                isSelected = currentRoute == "profile",
                onClick = { onNavigate("profile") }
            )
        }
    }
}

@Composable
private fun NavItem(
    icon: ImageVector,
    label: String,
    isSelected: Boolean,
    isLivePill: Boolean = false,
    isAccent: Boolean = false,
    onClick: () -> Unit
) {
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        modifier = Modifier
            .clip(RoundedCornerShape(8.dp))
            .clickable { onClick() }
            .padding(horizontal = 8.dp, vertical = 4.dp)
    ) {
        Box(contentAlignment = Alignment.TopEnd) {
            Icon(
                imageVector = icon,
                contentDescription = label,
                tint = when {
                    isSelected && isAccent -> DieselAccentGold
                    isSelected -> DieselAccentCyan
                    isAccent -> DieselAccentGold.copy(alpha = 0.7f)
                    else -> DieselTextMuted
                },
                modifier = Modifier.size(22.dp)
            )
            if (isLivePill) {
                Box(
                    modifier = Modifier
                        .size(6.dp)
                        .clip(CircleShape)
                        .background(DieselAccentRed)
                )
            }
        }
        Spacer(modifier = Modifier.height(2.dp))
        Text(
            text = label,
            fontSize = 10.sp,
            fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium,
            color = when {
                isSelected && isAccent -> DieselAccentGold
                isSelected -> DieselAccentCyan
                isAccent -> DieselAccentGold.copy(alpha = 0.8f)
                else -> DieselTextMuted
            }
        )
    }
}

@Composable
fun DisclaimerBanner(
    modifier: Modifier = Modifier,
    lang: String = "fr"
) {
    Surface(
        color = DieselCardBgElevated.copy(alpha = 0.6f),
        shape = RoundedCornerShape(8.dp),
        border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
        modifier = modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier.padding(10.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Icon(
                imageVector = Icons.Default.Info,
                contentDescription = null,
                tint = DieselAccentYellow,
                modifier = Modifier.size(16.dp)
            )
            Spacer(modifier = Modifier.width(8.dp))
            Text(
                text = LocalizationManager.getTranslation("disclaimer_text", lang),
                color = DieselTextSecondary,
                fontSize = 11.sp,
                lineHeight = 15.sp
            )
        }
    }
}

@Composable
fun TeamCrestView(
    team: Team,
    size: Int = 36
) {
    Box(
        modifier = Modifier
            .size(size.dp)
            .clip(CircleShape)
            .background(Color(team.logoColor))
            .border(1.dp, DieselBorderBright, CircleShape),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = team.code.take(3),
            color = if (team.logoColor == 0xFFFFFFFF) Color.Black else Color.White,
            fontWeight = FontWeight.Black,
            fontSize = (size * 0.35).sp,
            textAlign = TextAlign.Center
        )
    }
}

@Composable
fun ConfidenceGauge(
    score: Int, // 0 to 100
    modifier: Modifier = Modifier,
    label: String = "Score DIESEL ✖"
) {
    val color = when {
        score >= 80 -> DieselAccentGreen
        score >= 65 -> DieselAccentGold
        score >= 50 -> DieselAccentYellow
        else -> DieselAccentRed
    }

    Column(modifier = modifier, horizontalAlignment = Alignment.CenterHorizontally) {
        Box(contentAlignment = Alignment.Center) {
            CircularProgressIndicator(
                progress = { score / 100f },
                modifier = Modifier.size(54.dp),
                color = color,
                trackColor = DieselBorder,
                strokeWidth = 5.dp
            )
            Text(
                text = "$score%",
                color = DieselTextPrimary,
                fontWeight = FontWeight.Black,
                fontSize = 13.sp
            )
        }
        Spacer(modifier = Modifier.height(4.dp))
        Text(
            text = label,
            color = DieselTextSecondary,
            fontSize = 10.sp,
            fontWeight = FontWeight.Medium
        )
    }
}

@Composable
fun FormStreakChips(
    results: List<MatchResult>,
    modifier: Modifier = Modifier
) {
    Row(modifier = modifier, horizontalArrangement = Arrangement.spacedBy(4.dp)) {
        results.take(5).forEach { res ->
            val bg = when (res) {
                MatchResult.WIN -> DieselAccentGreen
                MatchResult.DRAW -> DieselAccentYellow
                MatchResult.LOSS -> DieselAccentRed
            }
            val letter = when (res) {
                MatchResult.WIN -> "V"
                MatchResult.DRAW -> "N"
                MatchResult.LOSS -> "D"
            }
            Box(
                modifier = Modifier
                    .size(20.dp)
                    .clip(CircleShape)
                    .background(bg),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = letter,
                    color = DieselDarkBackground,
                    fontWeight = FontWeight.Black,
                    fontSize = 10.sp
                )
            }
        }
    }
}

@Composable
fun MatchSummaryCard(
    match: FootballMatch,
    onClick: () -> Unit,
    onFavoriteToggle: () -> Unit,
    isFavorite: Boolean,
    modifier: Modifier = Modifier
) {
    Surface(
        color = DieselCardBg,
        shape = RoundedCornerShape(12.dp),
        border = androidx.compose.foundation.BorderStroke(
            1.dp,
            if (match.status == MatchStatus.LIVE) DieselAccentRed.copy(alpha = 0.5f) else DieselBorder
        ),
        modifier = modifier
            .fillMaxWidth()
            .clickable { onClick() }
    ) {
        Column(modifier = Modifier.padding(14.dp)) {
            // Header League & Status
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(text = match.league.countryFlag, fontSize = 14.sp)
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(
                        text = match.league.name,
                        color = DieselTextSecondary,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.SemiBold
                    )
                }

                Row(verticalAlignment = Alignment.CenterVertically) {
                    if (match.status == MatchStatus.LIVE) {
                        Surface(
                            color = DieselAccentRed,
                            shape = RoundedCornerShape(6.dp)
                        ) {
                            Text(
                                text = "LIVE ${match.liveState?.minute ?: 0}'",
                                color = Color.White,
                                fontWeight = FontWeight.Black,
                                fontSize = 10.sp,
                                modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                            )
                        }
                    } else {
                        Text(
                            text = match.matchDateTime,
                            color = DieselAccentCyan,
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }

                    Spacer(modifier = Modifier.width(8.dp))
                    IconButton(
                        onClick = onFavoriteToggle,
                        modifier = Modifier.size(24.dp)
                    ) {
                        Icon(
                            imageVector = if (isFavorite) Icons.Default.Star else Icons.Outlined.StarBorder,
                            contentDescription = "Favorite",
                            tint = if (isFavorite) DieselAccentGold else DieselTextMuted,
                            modifier = Modifier.size(18.dp)
                        )
                    }
                }
            }

            Spacer(modifier = Modifier.height(12.dp))

            // Teams & Scores / Time
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                // Home Team
                Column(
                    modifier = Modifier.weight(1f),
                    horizontalAlignment = Alignment.Start
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        TeamCrestView(team = match.homeTeam, size = 32)
                        Spacer(modifier = Modifier.width(8.dp))
                        Text(
                            text = match.homeTeam.name,
                            color = DieselTextPrimary,
                            fontWeight = FontWeight.Bold,
                            fontSize = 14.sp,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        text = "30m : ${match.stats30Home.wins}V ${match.stats30Home.draws}N ${match.stats30Home.losses}D (${match.stats30Home.winRatePercent.toInt()}%)",
                        color = DieselTextMuted,
                        fontSize = 10.sp
                    )
                }

                // Middle Score / VS
                Box(
                    modifier = Modifier
                        .padding(horizontal = 12.dp)
                        .clip(RoundedCornerShape(8.dp))
                        .background(DieselCardBgElevated)
                        .padding(horizontal = 12.dp, vertical = 6.dp),
                    contentAlignment = Alignment.Center
                ) {
                    if (match.status == MatchStatus.LIVE && match.liveState != null) {
                        Text(
                            text = "${match.liveState.homeScore} - ${match.liveState.awayScore}",
                            color = DieselAccentGold,
                            fontWeight = FontWeight.Black,
                            fontSize = 18.sp
                        )
                    } else {
                        Text(
                            text = "VS",
                            color = DieselTextSecondary,
                            fontWeight = FontWeight.Black,
                            fontSize = 13.sp
                        )
                    }
                }

                // Away Team
                Column(
                    modifier = Modifier.weight(1f),
                    horizontalAlignment = Alignment.End
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(
                            text = match.awayTeam.name,
                            color = DieselTextPrimary,
                            fontWeight = FontWeight.Bold,
                            fontSize = 14.sp,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                        Spacer(modifier = Modifier.width(8.dp))
                        TeamCrestView(team = match.awayTeam, size = 32)
                    }
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        text = "30m : ${match.stats30Away.wins}V ${match.stats30Away.draws}N ${match.stats30Away.losses}D (${match.stats30Away.winRatePercent.toInt()}%)",
                        color = DieselTextMuted,
                        fontSize = 10.sp
                    )
                }
            }

            Spacer(modifier = Modifier.height(12.dp))
            HorizontalDivider(color = DieselBorder, thickness = 0.8.dp)
            Spacer(modifier = Modifier.height(10.dp))

            // DIESEL ✖ Recommendation & Confidence Row
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(4.dp))
                            .background(DieselAccentGold.copy(alpha = 0.15f))
                            .padding(horizontal = 6.dp, vertical = 3.dp)
                    ) {
                        Text(
                            text = "DIESEL ✖ TIP",
                            color = DieselAccentGold,
                            fontSize = 9.sp,
                            fontWeight = FontWeight.Black
                        )
                    }
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(
                        text = match.synthesis.mainPredictionTitle,
                        color = DieselTextPrimary,
                        fontWeight = FontWeight.SemiBold,
                        fontSize = 12.sp,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }

                Row(verticalAlignment = Alignment.CenterVertically) {
                    Surface(
                        color = DieselBorder,
                        shape = RoundedCornerShape(6.dp)
                    ) {
                        Text(
                            text = "@${match.synthesis.mainPredictionOdds}",
                            color = DieselAccentCyan,
                            fontWeight = FontWeight.Black,
                            fontSize = 12.sp,
                            modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                        )
                    }
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(
                        text = "${match.synthesis.overallConfidenceScore}% conf.",
                        color = DieselAccentGreen,
                        fontWeight = FontWeight.Bold,
                        fontSize = 11.sp
                    )
                }
            }
        }
    }
}

@Composable
fun ValueBetBadge(valuePercent: Double) {
    val bg = when {
        valuePercent >= 10.0 -> DieselAccentGreen
        valuePercent > 0 -> DieselAccentYellow
        else -> DieselAccentRed
    }
    Surface(
        color = bg.copy(alpha = 0.15f),
        shape = RoundedCornerShape(6.dp),
        border = androidx.compose.foundation.BorderStroke(1.dp, bg)
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = if (valuePercent > 0) "+$valuePercent%" else "$valuePercent%",
                color = bg,
                fontWeight = FontWeight.Black,
                fontSize = 11.sp
            )
            Spacer(modifier = Modifier.width(4.dp))
            Text(
                text = "VALUE",
                color = bg,
                fontWeight = FontWeight.Bold,
                fontSize = 9.sp
            )
        }
    }
}
