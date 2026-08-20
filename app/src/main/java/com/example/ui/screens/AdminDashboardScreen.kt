package com.example.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.model.FootballMatch
import com.example.data.repository.FootballDataProvider
import com.example.data.repository.PreferencesRepository
import com.example.ui.theme.*

@Composable
fun AdminDashboardScreen(
    matches: List<FootballMatch>,
    onBack: () -> Unit
) {
    var broadcastText by remember { mutableStateOf("") }
    var broadcastSentFeedback by remember { mutableStateOf<String?>(null) }
    var selectedTab by remember { mutableIntStateOf(0) } // 0: KPI, 1: Matchs, 2: Tarifs & Promo, 3: Diffusion

    Scaffold(
        topBar = {
            Surface(color = DieselSurfaceDark) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .statusBarsPadding()
                        .padding(horizontal = 8.dp, vertical = 8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    IconButton(onClick = onBack) {
                        Icon(
                            imageVector = Icons.AutoMirrored.Filled.ArrowBack,
                            contentDescription = "Retour",
                            tint = DieselTextPrimary
                        )
                    }
                    Spacer(modifier = Modifier.width(8.dp))
                    Column {
                        Text(
                            text = "CONSOLE D'ADMINISTRATION",
                            color = DieselAccentGold,
                            fontWeight = FontWeight.Black,
                            fontSize = 14.sp
                        )
                        Text(
                            text = "DIESEL ✖ Back-Office & Monitoring",
                            color = DieselTextSecondary,
                            fontSize = 10.sp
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
            // Tabs Row
            Surface(color = DieselSurfaceDark) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 12.dp, vertical = 6.dp),
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    val tabs = listOf("📊 KPI", "⚽ Matchs", "💎 Tarifs", "🔔 Broadcast")
                    tabs.forEachIndexed { idx, label ->
                        val isSel = selectedTab == idx
                        Surface(
                            color = if (isSel) DieselAccentGold else DieselCardBg,
                            shape = RoundedCornerShape(6.dp),
                            modifier = Modifier
                                .weight(1f)
                                .padding(horizontal = 2.dp)
                        ) {
                            TextButton(onClick = { selectedTab = idx }) {
                                Text(
                                    text = label,
                                    color = if (isSel) DieselDarkBackground else DieselTextSecondary,
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 11.sp
                                )
                            }
                        }
                    }
                }
            }

            LazyColumn(
                modifier = Modifier.fillMaxSize(),
                contentPadding = PaddingValues(16.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                when (selectedTab) {
                    0 -> {
                        // KPI Global Overview
                        item {
                            Text(
                                text = "📈 STATISTIQUES GLOBALES DE LA PLATEFORME",
                                color = DieselTextPrimary,
                                fontWeight = FontWeight.Black,
                                fontSize = 13.sp
                            )
                        }

                        item {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                AdminKpiCard("Utilisateurs Inscrits", "148,920", "+12% ce mois", DieselAccentCyan, Modifier.weight(1f))
                                AdminKpiCard("Abonnés VIP Actifs", "24,850", "16.7% conv.", DieselAccentGold, Modifier.weight(1f))
                            }
                        }

                        item {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                AdminKpiCard("Revenu Mensuel (MRR)", "248,250 €", "+18.4%", DieselAccentGreen, Modifier.weight(1f))
                                AdminKpiCard("Analyses Vues (24h)", "682,410", "Pic PSG vs OM", DieselAccentYellow, Modifier.weight(1f))
                            }
                        }

                        item {
                            Surface(
                                color = DieselCardBg,
                                shape = RoundedCornerShape(12.dp),
                                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Column(modifier = Modifier.padding(14.dp)) {
                                    Text(
                                        text = "Top Matchs Populaires Consultés :",
                                        color = DieselTextPrimary,
                                        fontWeight = FontWeight.Black,
                                        fontSize = 12.sp
                                    )
                                    Spacer(modifier = Modifier.height(8.dp))
                                    Text(text = "1. Paris Saint-Germain vs Olympique de Marseille (42.1% du trafic)", color = DieselTextSecondary, fontSize = 11.sp)
                                    Text(text = "2. Real Madrid vs Manchester City (31.4% du trafic)", color = DieselTextSecondary, fontSize = 11.sp)
                                    Text(text = "3. Arsenal vs Chelsea (14.2% du trafic)", color = DieselTextSecondary, fontSize = 11.sp)
                                }
                            }
                        }
                    }

                    1 -> {
                        // Match Management
                        item {
                            Text(
                                text = "⚙️ GESTION DES ANALYSES & STATUTS DES MATCHS",
                                color = DieselTextPrimary,
                                fontWeight = FontWeight.Black,
                                fontSize = 13.sp
                            )
                        }

                        items(matches) { m ->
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
                                        Text(
                                            text = "${m.homeTeam.name} vs ${m.awayTeam.name}",
                                            color = DieselTextPrimary,
                                            fontWeight = FontWeight.Bold,
                                            fontSize = 13.sp
                                        )
                                        Text(
                                            text = "Préd: ${m.synthesis.mainPredictionTitle} (@${m.synthesis.mainPredictionOdds})",
                                            color = DieselAccentGold,
                                            fontSize = 11.sp
                                        )
                                    }
                                    Surface(
                                        color = if (m.isFeatured) DieselAccentGold else DieselBorder,
                                        shape = RoundedCornerShape(6.dp)
                                    ) {
                                        Text(
                                            text = if (m.isFeatured) "⭐ TOP MATCH" else "STANDARD",
                                            color = if (m.isFeatured) DieselDarkBackground else DieselTextSecondary,
                                            fontWeight = FontWeight.Black,
                                            fontSize = 10.sp,
                                            modifier = Modifier.padding(horizontal = 6.dp, vertical = 3.dp)
                                        )
                                    }
                                }
                            }
                        }
                    }

                    2 -> {
                        // Tarifs & Subscriptions Override
                        item {
                            Text(
                                text = "💎 TARIFS DES ABONNEMENTS ET CODES PROMO",
                                color = DieselTextPrimary,
                                fontWeight = FontWeight.Black,
                                fontSize = 13.sp
                            )
                        }

                        items(FootballDataProvider.SUBSCRIPTION_PLANS) { plan ->
                            Surface(
                                color = DieselCardBg,
                                shape = RoundedCornerShape(10.dp),
                                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Row(
                                    modifier = Modifier.padding(12.dp),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Column {
                                        Text(text = plan.durationTitle, color = DieselTextPrimary, fontWeight = FontWeight.Bold, fontSize = 13.sp)
                                        Text(text = "${plan.durationDays} jours d'accès VIP", color = DieselTextSecondary, fontSize = 11.sp)
                                    }
                                    Text(text = "${plan.prices["EUR"]} €", color = DieselAccentGold, fontWeight = FontWeight.Black, fontSize = 14.sp)
                                }
                            }
                        }
                    }

                    3 -> {
                        // Push Broadcast
                        item {
                            Text(
                                text = "📢 ENVOYER UNE NOTIFICATION BROADCAST",
                                color = DieselTextPrimary,
                                fontWeight = FontWeight.Black,
                                fontSize = 13.sp
                            )
                        }

                        item {
                            Surface(
                                color = DieselCardBg,
                                shape = RoundedCornerShape(12.dp),
                                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Column(modifier = Modifier.padding(14.dp)) {
                                    Text(
                                        text = "Message Push à destination de tous les utilisateurs :",
                                        color = DieselTextSecondary,
                                        fontSize = 11.sp
                                    )
                                    Spacer(modifier = Modifier.height(8.dp))
                                    OutlinedTextField(
                                        value = broadcastText,
                                        onValueChange = { broadcastText = it },
                                        placeholder = { Text("Ex: ⚡ Alerte Value Bet : Chute de cote majeure sur PSG...", color = DieselTextMuted, fontSize = 11.sp) },
                                        colors = OutlinedTextFieldDefaults.colors(
                                            focusedBorderColor = DieselAccentGold,
                                            unfocusedBorderColor = DieselBorder,
                                            focusedTextColor = DieselTextPrimary,
                                            unfocusedTextColor = DieselTextPrimary
                                        ),
                                        modifier = Modifier.fillMaxWidth(),
                                        minLines = 3
                                    )
                                    Spacer(modifier = Modifier.height(10.dp))
                                    Button(
                                        onClick = {
                                            if (broadcastText.isNotBlank()) {
                                                PreferencesRepository.addBroadcastAlert(broadcastText)
                                                broadcastSentFeedback = "✅ Notification diffusée avec succès à 148,920 utilisateurs."
                                                broadcastText = ""
                                            }
                                        },
                                        colors = ButtonDefaults.buttonColors(containerColor = DieselAccentGold, contentColor = DieselDarkBackground),
                                        shape = RoundedCornerShape(8.dp),
                                        modifier = Modifier.fillMaxWidth()
                                    ) {
                                        Text("Diffuser Immédiatement", fontWeight = FontWeight.Black, fontSize = 12.sp)
                                    }
                                }
                            }
                            if (broadcastSentFeedback != null) {
                                Text(
                                    text = broadcastSentFeedback ?: "",
                                    color = DieselAccentGreen,
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 11.sp,
                                    modifier = Modifier.padding(top = 6.dp)
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun AdminKpiCard(title: String, value: String, subtitle: String, color: Color, modifier: Modifier) {
    Surface(
        color = DieselCardBg,
        shape = RoundedCornerShape(12.dp),
        border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
        modifier = modifier
    ) {
        Column(modifier = Modifier.padding(12.dp)) {
            Text(text = title, color = DieselTextSecondary, fontSize = 10.sp)
            Spacer(modifier = Modifier.height(4.dp))
            Text(text = value, color = color, fontWeight = FontWeight.Black, fontSize = 18.sp)
            Spacer(modifier = Modifier.height(2.dp))
            Text(text = subtitle, color = DieselTextMuted, fontSize = 9.sp)
        }
    }
}
