package com.example.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.model.FootballMatch
import com.example.data.model.League
import com.example.data.repository.FootballDataProvider
import com.example.ui.components.MatchSummaryCard
import com.example.ui.theme.*

@Composable
fun MatchesScreen(
    matches: List<FootballMatch>,
    lang: String,
    onMatchClick: (FootballMatch) -> Unit,
    onFavoriteToggle: (String) -> Unit
) {
    var selectedLeagueId by remember { mutableStateOf<String?>("all") }
    var selectedDateTab by remember { mutableStateOf(1) } // 0: Hier, 1: Aujourd'hui, 2: Demain, 3: Ce week-end

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(DieselDarkBackground)
    ) {
        // Date selector bar
        Surface(
            color = DieselSurfaceDark,
            modifier = Modifier.fillMaxWidth()
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 12.dp, vertical = 8.dp),
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                val dates = listOf("Hier", "Aujourd'hui", "Demain", "Ce Week-End")
                dates.forEachIndexed { index, title ->
                    val isSelected = selectedDateTab == index
                    Surface(
                        color = if (isSelected) DieselAccentGold else DieselCardBg,
                        shape = RoundedCornerShape(8.dp),
                        modifier = Modifier
                            .weight(1f)
                            .padding(horizontal = 2.dp)
                            .clickable { selectedDateTab = index }
                    ) {
                        Text(
                            text = title,
                            color = if (isSelected) DieselDarkBackground else DieselTextSecondary,
                            fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium,
                            fontSize = 11.sp,
                            textAlign = androidx.compose.ui.text.style.TextAlign.Center,
                            modifier = Modifier.padding(vertical = 8.dp)
                        )
                    }
                }
            }
        }

        // Leagues horizontal chips
        LazyRow(
            contentPadding = PaddingValues(horizontal = 16.dp, vertical = 10.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            item {
                LeagueChip(
                    label = "Toutes les Compétitions",
                    flag = "🌍",
                    isSelected = selectedLeagueId == "all",
                    onClick = { selectedLeagueId = "all" }
                )
            }
            items(FootballDataProvider.ALL_LEAGUES) { league ->
                LeagueChip(
                    label = league.name,
                    flag = league.countryFlag,
                    isSelected = selectedLeagueId == league.id,
                    onClick = { selectedLeagueId = league.id }
                )
            }
        }

        // Filtered Matches List
        val filtered = matches.filter { match ->
            selectedLeagueId == "all" || match.league.id == selectedLeagueId
        }

        LazyColumn(
            modifier = Modifier.fillMaxSize(),
            contentPadding = PaddingValues(start = 16.dp, end = 16.dp, bottom = 90.dp, top = 4.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            item {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "${filtered.size} rencontres trouvées",
                        color = DieselTextSecondary,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.SemiBold
                    )
                    Text(
                        text = "Actualisé en temps réel",
                        color = DieselAccentCyan,
                        fontSize = 11.sp
                    )
                }
            }

            items(filtered) { match ->
                MatchSummaryCard(
                    match = match,
                    onClick = { onMatchClick(match) },
                    onFavoriteToggle = { onFavoriteToggle(match.id) },
                    isFavorite = match.isUserFavorite
                )
            }
        }
    }
}

@Composable
private fun LeagueChip(
    label: String,
    flag: String,
    isSelected: Boolean,
    onClick: () -> Unit
) {
    Surface(
        color = if (isSelected) DieselAccentCyan.copy(alpha = 0.15f) else DieselCardBg,
        shape = RoundedCornerShape(20.dp),
        border = androidx.compose.foundation.BorderStroke(
            1.dp,
            if (isSelected) DieselAccentCyan else DieselBorder
        ),
        modifier = Modifier.clickable { onClick() }
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(text = flag, fontSize = 12.sp)
            Spacer(modifier = Modifier.width(6.dp))
            Text(
                text = label,
                color = if (isSelected) DieselAccentCyan else DieselTextSecondary,
                fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium,
                fontSize = 11.sp
            )
        }
    }
}
