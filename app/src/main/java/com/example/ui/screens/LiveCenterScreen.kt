package com.example.ui.screens

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.model.*
import com.example.ui.components.TeamCrestView
import com.example.ui.theme.*
import kotlinx.coroutines.delay

@Composable
fun LiveCenterScreen(
    liveMatches: List<FootballMatch>,
    onMatchClick: (FootballMatch) -> Unit
) {
    var selectedMatch by remember { mutableStateOf(liveMatches.firstOrNull()) }

    // Live clock ticker simulation state
    var liveMinute by remember { mutableIntStateOf(selectedMatch?.liveState?.minute ?: 64) }

    LaunchedEffect(selectedMatch) {
        while (true) {
            delay(4000L) // updates every 4s for interactive experience
            if (liveMinute < 90) {
                liveMinute += 1
            }
        }
    }

    if (liveMatches.isEmpty()) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(DieselDarkBackground),
            contentAlignment = Alignment.Center
        ) {
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Icon(
                    imageVector = Icons.Default.SportsSoccer,
                    contentDescription = null,
                    tint = DieselTextMuted,
                    modifier = Modifier.size(48.dp)
                )
                Spacer(modifier = Modifier.height(12.dp))
                Text(
                    text = "Aucun match en direct pour le moment.",
                    color = DieselTextSecondary,
                    fontSize = 14.sp
                )
            }
        }
        return
    }

    val match = selectedMatch ?: liveMatches.first()
    val live = match.liveState

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(DieselDarkBackground),
        contentPadding = PaddingValues(bottom = 90.dp)
    ) {
        // Top live match banner selector (if multiple)
        if (liveMatches.size > 1) {
            item {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp, vertical = 8.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    liveMatches.forEach { m ->
                        val isSel = m.id == match.id
                        Surface(
                            color = if (isSel) DieselAccentRed else DieselCardBg,
                            shape = RoundedCornerShape(8.dp),
                            modifier = Modifier.clickable {
                                selectedMatch = m
                                liveMinute = m.liveState?.minute ?: 64
                            }
                        ) {
                            Text(
                                text = "${m.homeTeam.code} vs ${m.awayTeam.code} (${m.liveState?.homeScore}-${m.liveState?.awayScore})",
                                color = if (isSel) Color.White else DieselTextSecondary,
                                fontSize = 11.sp,
                                fontWeight = FontWeight.Bold,
                                modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp)
                            )
                        }
                    }
                }
            }
        }

        // Main Live Scoreboard
        item {
            Surface(
                color = DieselSurfaceDark,
                shape = RoundedCornerShape(16.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselAccentRed.copy(alpha = 0.5f)),
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(16.dp)
            ) {
                Column(
                    modifier = Modifier.padding(16.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "${match.league.countryFlag} ${match.league.name}",
                            color = DieselTextSecondary,
                            fontSize = 11.sp,
                            fontWeight = FontWeight.SemiBold
                        )
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Box(
                                modifier = Modifier
                                    .size(8.dp)
                                    .clip(CircleShape)
                                    .background(DieselAccentRed)
                            )
                            Spacer(modifier = Modifier.width(6.dp))
                            Text(
                                text = "EN DIRECT — $liveMinute'",
                                color = DieselAccentRed,
                                fontWeight = FontWeight.Black,
                                fontSize = 12.sp
                            )
                        }
                    }

                    Spacer(modifier = Modifier.height(16.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        // Home Team
                        Column(
                            modifier = Modifier.weight(1f),
                            horizontalAlignment = Alignment.CenterHorizontally
                        ) {
                            TeamCrestView(team = match.homeTeam, size = 52)
                            Spacer(modifier = Modifier.height(8.dp))
                            Text(
                                text = match.homeTeam.name,
                                color = DieselTextPrimary,
                                fontWeight = FontWeight.Black,
                                fontSize = 14.sp,
                                textAlign = TextAlign.Center
                            )
                        }

                        // Live Score Display
                        Column(
                            horizontalAlignment = Alignment.CenterHorizontally,
                            modifier = Modifier.padding(horizontal = 16.dp)
                        ) {
                            Text(
                                text = "${live?.homeScore ?: 0} - ${live?.awayScore ?: 0}",
                                color = DieselAccentGold,
                                fontWeight = FontWeight.Black,
                                fontSize = 36.sp,
                                letterSpacing = 2.sp
                            )
                            Text(
                                text = live?.period ?: "2ème Mi-Temps",
                                color = DieselTextSecondary,
                                fontSize = 11.sp
                            )
                        }

                        // Away Team
                        Column(
                            modifier = Modifier.weight(1f),
                            horizontalAlignment = Alignment.CenterHorizontally
                        ) {
                            TeamCrestView(team = match.awayTeam, size = 52)
                            Spacer(modifier = Modifier.height(8.dp))
                            Text(
                                text = match.awayTeam.name,
                                color = DieselTextPrimary,
                                fontWeight = FontWeight.Black,
                                fontSize = 14.sp,
                                textAlign = TextAlign.Center
                            )
                        }
                    }

                    Spacer(modifier = Modifier.height(12.dp))
                    Button(
                        onClick = { onMatchClick(match) },
                        colors = ButtonDefaults.buttonColors(
                            containerColor = DieselCardBgElevated,
                            contentColor = DieselAccentCyan
                        ),
                        shape = RoundedCornerShape(8.dp),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Text(
                            text = "Ouvrir l'Analyse Complète ➔",
                            fontWeight = FontWeight.Bold,
                            fontSize = 12.sp
                        )
                    }
                }
            }
        }

        // Live Momentum Wave
        item {
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(12.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 6.dp)
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = "📊 MOMENTUM DU MATCH",
                            color = DieselTextPrimary,
                            fontSize = 12.sp,
                            fontWeight = FontWeight.Black
                        )
                        Text(
                            text = "Pression dominante ${match.homeTeam.code}",
                            color = DieselAccentCyan,
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }
                    Spacer(modifier = Modifier.height(12.dp))

                    // Simple Live Momentum Graph
                    Canvas(
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(60.dp)
                    ) {
                        val points = live?.momentumListHome ?: listOf(20, 40, 30, 60, 50, 75, 45, 70, 85, 80)
                        val stepX = size.width / (points.size - 1)
                        val midY = size.height / 2

                        // Zero axis line
                        drawLine(
                            color = DieselBorderBright,
                            start = Offset(0f, midY),
                            end = Offset(size.width, midY),
                            strokeWidth = 1.dp.toPx()
                        )

                        val path = Path()
                        points.forEachIndexed { index, value ->
                            val x = index * stepX
                            val y = midY - (value / 100f) * (midY - 4.dp.toPx())
                            if (index == 0) path.moveTo(x, y) else path.lineTo(x, y)
                        }

                        drawPath(
                            path = path,
                            color = DieselAccentCyan,
                            style = Stroke(width = 3.dp.toPx())
                        )
                    }
                }
            }
        }

        // Live Stats Table Comparison
        if (live != null) {
            item {
                Surface(
                    color = DieselCardBg,
                    shape = RoundedCornerShape(12.dp),
                    border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp, vertical = 6.dp)
                ) {
                    Column(modifier = Modifier.padding(14.dp)) {
                        Text(
                            text = "📈 STATISTIQUES DU MATCH EN DIRECT",
                            color = DieselTextPrimary,
                            fontWeight = FontWeight.Black,
                            fontSize = 12.sp
                        )
                        Spacer(modifier = Modifier.height(12.dp))

                        LiveStatComparisonRow("Possession", "${live.possessionHome}%", "${live.possessionAway}%", live.possessionHome, live.possessionAway)
                        LiveStatComparisonRow("Expected Goals (xG)", "${live.xGHome}", "${live.xGAway}", (live.xGHome * 10).toInt(), (live.xGAway * 10).toInt())
                        LiveStatComparisonRow("Tirs Cadrés", "${live.shotsOnTargetHome}", "${live.shotsOnTargetAway}", live.shotsOnTargetHome, live.shotsOnTargetAway)
                        LiveStatComparisonRow("Tirs Totaux", "${live.shotsHome}", "${live.shotsAway}", live.shotsHome, live.shotsAway)
                        LiveStatComparisonRow("Attaques Dangereuses", "${live.dangerousAttacksHome}", "${live.dangerousAttacksAway}", live.dangerousAttacksHome, live.dangerousAttacksAway)
                        LiveStatComparisonRow("Corners", "${live.cornersHome}", "${live.cornersAway}", live.cornersHome, live.cornersAway)
                        LiveStatComparisonRow("Fautes", "${live.foulsHome}", "${live.foulsAway}", live.foulsHome, live.foulsAway)
                    }
                }
            }

            // Live Timeline Events
            item {
                Text(
                    text = "⏱️ TIMELINE DES ÉVÉNEMENTS",
                    color = DieselTextPrimary,
                    fontWeight = FontWeight.Black,
                    fontSize = 13.sp,
                    modifier = Modifier.padding(start = 16.dp, end = 16.dp, top = 14.dp, bottom = 8.dp)
                )
            }

            items(live.events.reversed()) { ev ->
                LiveEventRow(event = ev, homeTeamId = match.homeTeam.id)
            }
        }
    }
}

@Composable
private fun LiveStatComparisonRow(
    title: String,
    leftVal: String,
    rightVal: String,
    leftProgress: Int,
    rightProgress: Int
) {
    val total = (leftProgress + rightProgress).coerceAtLeast(1)
    val leftRatio = leftProgress.toFloat() / total.toFloat()

    Column(modifier = Modifier.padding(vertical = 5.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text(text = leftVal, color = DieselAccentGold, fontWeight = FontWeight.Bold, fontSize = 12.sp)
            Text(text = title, color = DieselTextSecondary, fontSize = 11.sp)
            Text(text = rightVal, color = DieselAccentCyan, fontWeight = FontWeight.Bold, fontSize = 12.sp)
        }
        Spacer(modifier = Modifier.height(4.dp))
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(5.dp)
                .clip(RoundedCornerShape(3.dp))
                .background(DieselBorder)
        ) {
            Box(
                modifier = Modifier
                    .weight(leftRatio.coerceIn(0.05f, 0.95f))
                    .fillMaxHeight()
                    .background(DieselAccentGold)
            )
            Box(
                modifier = Modifier
                    .weight((1f - leftRatio).coerceIn(0.05f, 0.95f))
                    .fillMaxHeight()
                    .background(DieselAccentCyan)
            )
        }
    }
}

@Composable
private fun LiveEventRow(event: LiveEvent, homeTeamId: String) {
    val isHome = event.teamId == homeTeamId
    Surface(
        color = DieselCardBgElevated,
        shape = RoundedCornerShape(8.dp),
        border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 4.dp)
    ) {
        Row(
            modifier = Modifier.padding(10.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .size(28.dp)
                    .clip(CircleShape)
                    .background(if (event.type == LiveEventType.GOAL) DieselAccentGreen else DieselBorderBright),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = "${event.minute}'",
                    color = if (event.type == LiveEventType.GOAL) DieselDarkBackground else Color.White,
                    fontWeight = FontWeight.Black,
                    fontSize = 10.sp
                )
            }
            Spacer(modifier = Modifier.width(10.dp))
            Column(modifier = Modifier.weight(1f)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        text = if (event.type == LiveEventType.GOAL) "⚽ BUT (${event.teamName})" else if (event.type == LiveEventType.YELLOW_CARD) "🟨 CARTON JAUNE" else "🔁 REMPLACEMENT",
                        color = if (event.type == LiveEventType.GOAL) DieselAccentGreen else DieselAccentYellow,
                        fontWeight = FontWeight.Black,
                        fontSize = 11.sp
                    )
                }
                Text(
                    text = "${event.playerPrimary} ${if (event.playerSecondary != null) "(Passe: ${event.playerSecondary})" else ""}",
                    color = DieselTextPrimary,
                    fontWeight = FontWeight.Bold,
                    fontSize = 12.sp
                )
                Text(
                    text = event.description,
                    color = DieselTextSecondary,
                    fontSize = 10.sp
                )
            }
        }
    }
}
