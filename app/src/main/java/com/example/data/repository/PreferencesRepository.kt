package com.example.data.repository

import com.example.data.model.UserProfile
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

object PreferencesRepository {

    private val _userProfile = MutableStateFlow(
        UserProfile(
            id = "usr_001",
            displayName = "Alexandre M.",
            email = "alexandre.pro@dieselx.app",
            country = "France",
            languageCode = "fr",
            currencyCode = "EUR",
            isPremium = true,
            premiumExpiryDate = "28 Février 2027",
            favoriteMatchIds = setOf("m1_psg_om", "m2_rma_mci"),
            favoriteTeamIds = setOf("psg", "rma", "rdc"),
            pushGoalAlerts = true,
            pushOddsAlerts = true,
            pushAiAlerts = true
        )
    )
    val userProfile: StateFlow<UserProfile> = _userProfile.asStateFlow()

    // Admin custom prices override map
    private val _customPlanPrices = MutableStateFlow<Map<String, Double>>(emptyMap())
    val customPlanPrices: StateFlow<Map<String, Double>> = _customPlanPrices.asStateFlow()

    // Admin promo code
    private val _activePromoDiscount = MutableStateFlow<Int>(0)
    val activePromoDiscount: StateFlow<Int> = _activePromoDiscount.asStateFlow()

    // Custom alerts list
    private val _broadcastAlerts = MutableStateFlow<List<String>>(
        listOf(
            "🔔 Alerte Cote : La cote du PSG est passée de 1.95 à 1.72 (-11.8%) suite à la titularisation de Dembélé.",
            "⭐ Value Bet Détecté : Plus de 2.5 buts Real Madrid vs Man City évalué à +10.6% de valeur.",
            "⚽ Live Flash : But de Bradley Barcola à la 19e minute (PSG 1 - 0 OM) !"
        )
    )
    val broadcastAlerts: StateFlow<List<String>> = _broadcastAlerts.asStateFlow()

    fun toggleFavoriteMatch(matchId: String) {
        val current = _userProfile.value.favoriteMatchIds
        val updated = if (current.contains(matchId)) current - matchId else current + matchId
        _userProfile.value = _userProfile.value.copy(favoriteMatchIds = updated)
    }

    fun setLanguage(lang: String) {
        _userProfile.value = _userProfile.value.copy(languageCode = lang)
    }

    fun setCurrency(currency: String) {
        _userProfile.value = _userProfile.value.copy(currencyCode = currency)
    }

    fun setPremiumStatus(isPrem: Boolean) {
        _userProfile.value = _userProfile.value.copy(
            isPremium = isPrem,
            premiumExpiryDate = if (isPrem) "28 Février 2027" else null
        )
    }

    fun updateNotifications(goals: Boolean, odds: Boolean, ai: Boolean) {
        _userProfile.value = _userProfile.value.copy(
            pushGoalAlerts = goals,
            pushOddsAlerts = odds,
            pushAiAlerts = ai
        )
    }

    fun addBroadcastAlert(message: String) {
        _broadcastAlerts.value = listOf(message) + _broadcastAlerts.value
    }

    fun applyPromoCode(code: String): Boolean {
        return if (code.trim().uppercase() == "DIESEL2026" || code.trim().uppercase() == "VIP50") {
            _activePromoDiscount.value = 50
            true
        } else false
    }

    fun updatePlanPrice(planId: String, newPrice: Double) {
        val current = _customPlanPrices.value.toMutableMap()
        current[planId] = newPrice
        _customPlanPrices.value = current
    }
}
