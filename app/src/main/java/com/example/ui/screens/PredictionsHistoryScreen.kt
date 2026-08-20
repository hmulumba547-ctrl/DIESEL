package com.example.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Cancel
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.model.PredictionHistoryItem
import com.example.data.repository.FootballDataProvider
import com.example.ui.components.DisclaimerBanner
import com.example.ui.theme.*

@Composable
fun PredictionsHistoryScreen(lang: String) {
    val history = FootballDataProvider.getPredictionHistory()
    val wonCount = history.count { it.isWon }
    val totalCount = history.size
    val winRate = ((wonCount.toDouble() / totalCount) * 100).toInt()
    val totalProfit = history.sumOf { it.profitUnits }
    val roiPercent = ((totalProfit / totalCount) * 100).toInt()

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(DieselDarkBackground),
        contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 12.dp, bottom = 90.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Text(
                text = "📜 HISTORIQUE & TRANSPARENCE DIESEL ✖",
                color = DieselTextPrimary,
                fontWeight = FontWeight.Black,
                fontSize = 16.sp
            )
            Text(
                text = "Bilan certifié des analyses et prédictions statistiques publiées.",
                color = DieselTextSecondary,
                fontSize = 11.sp
            )
        }

        // Summary Performance KPI Card
        item {
            Surface(
                color = DieselSurfaceDark,
                shape = RoundedCornerShape(14.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorderBright),
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(16.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    KpiStatBox("Taux de Réussite", "$winRate%", DieselAccentGreen)
                    KpiStatBox("ROI Global", "+$roiPercent%", DieselAccentGold)
                    KpiStatBox("Unités Profit", "+${String.format("%.2f", totalProfit)} U", DieselAccentCyan)
                    KpiStatBox("Analyses", "$totalCount", DieselTextPrimary)
                }
            }
        }

        item {
            Text(
                text = "Dernières Recommandations Traitées :",
                color = DieselTextSecondary,
                fontWeight = FontWeight.Bold,
                fontSize = 12.sp
            )
        }

        items(history) { item ->
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(10.dp),
                border = androidx.compose.foundation.BorderStroke(
                    1.dp,
                    if (item.isWon) DieselAccentGreen.copy(alpha = 0.4f) else DieselAccentRed.copy(alpha = 0.4f)
                ),
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier.padding(12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Text(text = item.date, color = DieselTextMuted, fontSize = 10.sp)
                            Spacer(modifier = Modifier.width(6.dp))
                            Text(text = "• ${item.leagueName}", color = DieselAccentCyan, fontSize = 10.sp, fontWeight = FontWeight.SemiBold)
                        }
                        Spacer(modifier = Modifier.height(2.dp))
                        Text(text = item.matchTitle, color = DieselTextPrimary, fontWeight = FontWeight.Bold, fontSize = 13.sp)
                        Spacer(modifier = Modifier.height(2.dp))
                        Text(
                            text = "Tip : ${item.tip} (@${item.odds})",
                            color = DieselAccentGold,
                            fontSize = 11.sp,
                            fontWeight = FontWeight.SemiBold
                        )
                    }

                    Column(horizontalAlignment = Alignment.End) {
                        Surface(
                            color = if (item.isWon) DieselAccentGreen.copy(alpha = 0.2f) else DieselAccentRed.copy(alpha = 0.2f),
                            shape = RoundedCornerShape(6.dp)
                        ) {
                            Row(
                                modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Icon(
                                    imageVector = if (item.isWon) Icons.Default.CheckCircle else Icons.Default.Cancel,
                                    contentDescription = null,
                                    tint = if (item.isWon) DieselAccentGreen else DieselAccentRed,
                                    modifier = Modifier.size(12.dp)
                                )
                                Spacer(modifier = Modifier.width(4.dp))
                                Text(
                                    text = if (item.isWon) "GAGNÉ" else "PERDU",
                                    color = if (item.isWon) DieselAccentGreen else DieselAccentRed,
                                    fontWeight = FontWeight.Black,
                                    fontSize = 10.sp
                                )
                            }
                        }
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            text = "Score : ${item.finalScore}",
                            color = DieselTextSecondary,
                            fontSize = 10.sp
                        )
                    }
                }
            }
        }

        item {
            DisclaimerBanner(lang = lang)
        }
    }
}

@Composable
private fun KpiStatBox(title: String, value: String, color: Color) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text(text = value, color = color, fontWeight = FontWeight.Black, fontSize = 15.sp)
        Spacer(modifier = Modifier.height(2.dp))
        Text(text = title, color = DieselTextMuted, fontSize = 9.sp)
    }
}
