package com.example

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import com.example.data.model.FootballMatch
import com.example.data.repository.FootballDataProvider
import com.example.data.repository.PreferencesRepository
import com.example.ui.components.*
import com.example.ui.screens.*
import com.example.ui.theme.DieselDarkBackground
import com.example.ui.theme.DieselTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            DieselTheme {
                DieselApp()
            }
        }
    }
}

@Composable
fun DieselApp() {
    var currentRoute by remember { mutableStateOf("home") }
    var selectedMatch by remember { mutableStateOf<FootballMatch?>(null) }
    var showSearchDialog by remember { mutableStateOf(false) }
    var showAlertsDialog by remember { mutableStateOf(false) }

    val userProfile by PreferencesRepository.userProfile.collectAsState()
    val broadcastAlerts by PreferencesRepository.broadcastAlerts.collectAsState()

    // Match list with user favorite states reactive
    val matches = remember(userProfile.favoriteMatchIds) {
        FootballDataProvider.getAllMatches().map { match ->
            match.copy(isUserFavorite = userProfile.favoriteMatchIds.contains(match.id))
        }
    }

    // Handle back button on Android
    BackHandler(enabled = selectedMatch != null || currentRoute == "admin") {
        if (selectedMatch != null) {
            selectedMatch = null
        } else if (currentRoute == "admin") {
            currentRoute = "home"
        }
    }

    Scaffold(
        topBar = {
            if (selectedMatch == null && currentRoute != "admin") {
                DieselTopBar(
                    isPremium = userProfile.isPremium,
                    alertCount = broadcastAlerts.size,
                    onSearchClick = { showSearchDialog = true },
                    onAlertsClick = { showAlertsDialog = true },
                    onPremiumClick = { currentRoute = "premium" },
                    onAdminClick = { currentRoute = "admin" }
                )
            }
        },
        bottomBar = {
            if (selectedMatch == null && currentRoute != "admin") {
                DieselBottomNav(
                    currentRoute = currentRoute,
                    onNavigate = { route ->
                        currentRoute = route
                    },
                    lang = userProfile.languageCode
                )
            }
        },
        containerColor = DieselDarkBackground
    ) { innerPadding ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
                .background(DieselDarkBackground)
        ) {
            if (selectedMatch != null) {
                MatchDetailScreen(
                    match = selectedMatch!!,
                    isPremium = userProfile.isPremium,
                    lang = userProfile.languageCode,
                    onBack = { selectedMatch = null },
                    onFavoriteToggle = {
                        PreferencesRepository.toggleFavoriteMatch(selectedMatch!!.id)
                        selectedMatch = selectedMatch!!.copy(
                            isUserFavorite = !selectedMatch!!.isUserFavorite
                        )
                    },
                    onNavigatePremium = {
                        selectedMatch = null
                        currentRoute = "premium"
                    }
                )
            } else {
                when (currentRoute) {
                    "home" -> HomeScreen(
                        matches = matches,
                        isPremium = userProfile.isPremium,
                        lang = userProfile.languageCode,
                        onMatchClick = { match -> selectedMatch = match },
                        onFavoriteToggle = { matchId -> PreferencesRepository.toggleFavoriteMatch(matchId) },
                        onNavigate = { route -> currentRoute = route },
                        onSearchClick = { showSearchDialog = true }
                    )
                    "matches" -> MatchesScreen(
                        matches = matches,
                        lang = userProfile.languageCode,
                        onMatchClick = { match -> selectedMatch = match },
                        onFavoriteToggle = { matchId -> PreferencesRepository.toggleFavoriteMatch(matchId) }
                    )
                    "live" -> LiveCenterScreen(
                        liveMatches = matches.filter { it.status == com.example.data.model.MatchStatus.LIVE },
                        onMatchClick = { match -> selectedMatch = match }
                    )
                    "history" -> PredictionsHistoryScreen(
                        lang = userProfile.languageCode
                    )
                    "premium" -> PremiumScreen(
                        isPremium = userProfile.isPremium,
                        currencyCode = userProfile.currencyCode,
                        onActivatePlan = { plan ->
                            PreferencesRepository.setPremiumStatus(true)
                            currentRoute = "home"
                        },
                        onCurrencyChange = { curr ->
                            PreferencesRepository.setCurrency(curr)
                        }
                    )
                    "profile" -> ProfileScreen(
                        user = userProfile,
                        onLanguageChange = { lang -> PreferencesRepository.setLanguage(lang) },
                        onCurrencyChange = { curr -> PreferencesRepository.setCurrency(curr) },
                        onTogglePremiumDemo = {
                            PreferencesRepository.setPremiumStatus(!userProfile.isPremium)
                        }
                    )
                    "admin" -> AdminDashboardScreen(
                        matches = matches,
                        onBack = { currentRoute = "home" }
                    )
                }
            }
        }
    }

    // Global Search Modal
    if (showSearchDialog) {
        SearchDialog(
            allMatches = matches,
            onDismiss = { showSearchDialog = false },
            onMatchSelected = { match ->
                selectedMatch = match
                showSearchDialog = false
            }
        )
    }

    // Alerts Dialog
    if (showAlertsDialog) {
        AlertsDialog(
            alerts = broadcastAlerts,
            onDismiss = { showAlertsDialog = false }
        )
    }
}
