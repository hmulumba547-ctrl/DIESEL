package com.example.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.model.UserProfile
import com.example.data.repository.PreferencesRepository
import com.example.ui.components.DisclaimerBanner
import com.example.ui.theme.*

@Composable
fun ProfileScreen(
    user: UserProfile,
    onLanguageChange: (String) -> Unit,
    onCurrencyChange: (String) -> Unit,
    onTogglePremiumDemo: () -> Unit
) {
    var pushGoals by remember { mutableStateOf(user.pushGoalAlerts) }
    var pushOdds by remember { mutableStateOf(user.pushOddsAlerts) }
    var pushAi by remember { mutableStateOf(user.pushAiAlerts) }

    val languages = listOf(
        "fr" to "🇫🇷 Français",
        "en" to "🇬🇧 English",
        "es" to "🇪🇸 Español",
        "pt" to "🇵🇹 Português",
        "ar" to "🇸🇦 العربية"
    )

    val currencies = listOf("EUR", "USD", "GBP", "CDF", "ZAR", "NGN", "XOF", "XAF")

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(DieselDarkBackground),
        contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 12.dp, bottom = 90.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // User Identity Card
        item {
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(14.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier.padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(
                        modifier = Modifier
                            .size(54.dp)
                            .clip(CircleShape)
                            .background(DieselAccentGold),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = user.displayName.take(1),
                            color = DieselDarkBackground,
                            fontWeight = FontWeight.Black,
                            fontSize = 22.sp
                        )
                    }
                    Spacer(modifier = Modifier.width(14.dp))
                    Column {
                        Text(
                            text = user.displayName,
                            color = DieselTextPrimary,
                            fontWeight = FontWeight.Black,
                            fontSize = 16.sp
                        )
                        Text(
                            text = user.email,
                            color = DieselTextSecondary,
                            fontSize = 12.sp
                        )
                        Spacer(modifier = Modifier.height(4.dp))
                        Surface(
                            color = if (user.isPremium) DieselAccentGold else DieselCardBgElevated,
                            shape = RoundedCornerShape(4.dp)
                        ) {
                            Text(
                                text = if (user.isPremium) "👑 MEMBRE VIP ACTIF" else "COMPTE GRATUIT",
                                color = if (user.isPremium) DieselDarkBackground else DieselTextSecondary,
                                fontWeight = FontWeight.Black,
                                fontSize = 10.sp,
                                modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                            )
                        }
                    }
                }
            }
        }

        // Demo Toggle VIP
        item {
            Surface(
                color = DieselCardBgElevated,
                shape = RoundedCornerShape(10.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselAccentCyan.copy(alpha = 0.4f)),
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { onTogglePremiumDemo() }
            ) {
                Row(
                    modifier = Modifier.padding(12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(
                            imageVector = Icons.Default.SwapHoriz,
                            contentDescription = null,
                            tint = DieselAccentCyan,
                            modifier = Modifier.size(20.dp)
                        )
                        Spacer(modifier = Modifier.width(8.dp))
                        Text(
                            text = "Mode Démo : Basculer VIP / Gratuit",
                            color = DieselTextPrimary,
                            fontWeight = FontWeight.Bold,
                            fontSize = 12.sp
                        )
                    }
                    Switch(
                        checked = user.isPremium,
                        onCheckedChange = { onTogglePremiumDemo() },
                        colors = SwitchDefaults.colors(checkedThumbColor = DieselAccentGold)
                    )
                }
            }
        }

        // Language Switcher
        item {
            Text(
                text = "🌐 Langue de l'application :",
                color = DieselTextPrimary,
                fontWeight = FontWeight.Bold,
                fontSize = 12.sp
            )
            Spacer(modifier = Modifier.height(6.dp))
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(10.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(8.dp)) {
                    languages.forEach { (code, title) ->
                        val isSel = user.languageCode == code
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(6.dp))
                                .clickable { onLanguageChange(code) }
                                .padding(horizontal = 10.dp, vertical = 8.dp),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = title,
                                color = if (isSel) DieselAccentGold else DieselTextPrimary,
                                fontWeight = if (isSel) FontWeight.Black else FontWeight.Normal,
                                fontSize = 12.sp
                            )
                            if (isSel) {
                                Icon(
                                    imageVector = Icons.Default.Check,
                                    contentDescription = null,
                                    tint = DieselAccentGold,
                                    modifier = Modifier.size(16.dp)
                                )
                            }
                        }
                    }
                }
            }
        }

        // Notification Preferences
        item {
            Text(
                text = "🔔 Préférences des Alertes & Notifications :",
                color = DieselTextPrimary,
                fontWeight = FontWeight.Bold,
                fontSize = 12.sp
            )
            Spacer(modifier = Modifier.height(6.dp))
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(10.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(10.dp)) {
                    NotificationToggleRow("Alertes Buts & Cartons Live", pushGoals) {
                        pushGoals = it
                        PreferencesRepository.updateNotifications(pushGoals, pushOdds, pushAi)
                    }
                    HorizontalDivider(color = DieselBorder, thickness = 0.5.dp)
                    NotificationToggleRow("Variations & Chutes de Cotes (-10%)", pushOdds) {
                        pushOdds = it
                        PreferencesRepository.updateNotifications(pushGoals, pushOdds, pushAi)
                    }
                    HorizontalDivider(color = DieselBorder, thickness = 0.5.dp)
                    NotificationToggleRow("Nouvelles Analyses IA & Value Bets", pushAi) {
                        pushAi = it
                        PreferencesRepository.updateNotifications(pushGoals, pushOdds, pushAi)
                    }
                }
            }
        }

        // Legal & Transparency
        item {
            DisclaimerBanner(lang = user.languageCode)
        }
    }
}

@Composable
private fun NotificationToggleRow(
    title: String,
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 6.dp),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Text(text = title, color = DieselTextPrimary, fontSize = 12.sp, modifier = Modifier.weight(1f))
        Switch(
            checked = checked,
            onCheckedChange = onCheckedChange,
            colors = SwitchDefaults.colors(checkedThumbColor = DieselAccentGold)
        )
    }
}
