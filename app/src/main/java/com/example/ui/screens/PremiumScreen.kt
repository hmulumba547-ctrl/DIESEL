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
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.model.SubscriptionPlan
import com.example.data.repository.FootballDataProvider
import com.example.data.repository.PreferencesRepository
import com.example.ui.theme.*
import com.example.util.LocalizationManager

@Composable
fun PremiumScreen(
    isPremium: Boolean,
    currencyCode: String,
    onActivatePlan: (SubscriptionPlan) -> Unit,
    onCurrencyChange: (String) -> Unit
) {
    var selectedPlanId by remember { mutableStateOf("plan_3m") }
    var promoInput by remember { mutableStateOf("") }
    var promoMessage by remember { mutableStateOf<String?>(null) }
    var selectedPaymentMethod by remember { mutableStateOf("google_play") }

    val currencies = listOf("EUR", "USD", "GBP", "CDF", "ZAR", "NGN", "XOF", "XAF")

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(DieselDarkBackground),
        contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 12.dp, bottom = 90.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // VIP Banner Header
        item {
            Surface(
                color = DieselSurfaceDark,
                shape = RoundedCornerShape(16.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselAccentGold),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(
                            imageVector = Icons.Default.Stars,
                            contentDescription = null,
                            tint = DieselAccentGold,
                            modifier = Modifier.size(24.dp)
                        )
                        Spacer(modifier = Modifier.width(8.dp))
                        Text(
                            text = "DIESEL ✖ VIP ACCESS",
                            color = DieselAccentGold,
                            fontWeight = FontWeight.Black,
                            fontSize = 18.sp
                        )
                    }
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                        text = "Statut actuel : ${if (isPremium) "🟢 ABONNÉ VIP ACTIF" else "⚪ VERSION GRATUITE"}",
                        color = if (isPremium) DieselAccentGreen else DieselTextSecondary,
                        fontWeight = FontWeight.Bold,
                        fontSize = 12.sp
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        text = "Accédez au moteur statistique complet des 30 matchs, alertes de chutes de cotes, et toutes les opportunités Value Bet.",
                        color = DieselTextSecondary,
                        fontSize = 11.sp,
                        lineHeight = 16.sp
                    )
                }
            }
        }

        // Currency Selector
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "Devise d'affichage :",
                    color = DieselTextSecondary,
                    fontSize = 11.sp,
                    fontWeight = FontWeight.SemiBold
                )
                LazyRow(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                    items(currencies) { curr ->
                        val isSel = curr == currencyCode
                        Surface(
                            color = if (isSel) DieselAccentGold else DieselCardBg,
                            shape = RoundedCornerShape(6.dp),
                            modifier = Modifier.clickable { onCurrencyChange(curr) }
                        ) {
                            Text(
                                text = curr,
                                color = if (isSel) DieselDarkBackground else DieselTextSecondary,
                                fontWeight = FontWeight.Bold,
                                fontSize = 10.sp,
                                modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
                            )
                        }
                    }
                }
            }
        }

        // Plans Selection
        items(FootballDataProvider.SUBSCRIPTION_PLANS) { plan ->
            val isSelected = plan.id == selectedPlanId
            val rawPrice = plan.prices[currencyCode] ?: plan.prices["EUR"] ?: 9.99
            val formattedPrice = LocalizationManager.formatPrice(rawPrice, currencyCode)

            Surface(
                color = if (isSelected) DieselCardBgElevated else DieselCardBg,
                shape = RoundedCornerShape(12.dp),
                border = androidx.compose.foundation.BorderStroke(
                    if (isSelected) 2.dp else 1.dp,
                    if (isSelected) DieselAccentGold else DieselBorder
                ),
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { selectedPlanId = plan.id }
            ) {
                Row(
                    modifier = Modifier.padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        RadioButton(
                            selected = isSelected,
                            onClick = { selectedPlanId = plan.id },
                            colors = RadioButtonDefaults.colors(selectedColor = DieselAccentGold)
                        )
                        Spacer(modifier = Modifier.width(8.dp))
                        Column {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Text(
                                    text = plan.durationTitle,
                                    color = DieselTextPrimary,
                                    fontWeight = FontWeight.Black,
                                    fontSize = 14.sp
                                )
                                if (plan.tag.isNotEmpty()) {
                                    Spacer(modifier = Modifier.width(6.dp))
                                    Surface(
                                        color = if (plan.isPopular) DieselAccentGold else DieselBorder,
                                        shape = RoundedCornerShape(4.dp)
                                    ) {
                                        Text(
                                            text = plan.tag,
                                            color = if (plan.isPopular) DieselDarkBackground else DieselTextPrimary,
                                            fontWeight = FontWeight.Black,
                                            fontSize = 9.sp,
                                            modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
                                        )
                                    }
                                }
                            }
                            Text(
                                text = "Accès VIP complet pendant ${plan.durationDays} jours",
                                color = DieselTextSecondary,
                                fontSize = 11.sp
                            )
                        }
                    }

                    Column(horizontalAlignment = Alignment.End) {
                        Text(
                            text = formattedPrice,
                            color = DieselAccentGold,
                            fontWeight = FontWeight.Black,
                            fontSize = 15.sp
                        )
                        if (plan.discountPercent > 0) {
                            Text(
                                text = "-${plan.discountPercent}% économie",
                                color = DieselAccentGreen,
                                fontWeight = FontWeight.Bold,
                                fontSize = 10.sp
                            )
                        }
                    }
                }
            }
        }

        // Promo Code
        item {
            Surface(
                color = DieselCardBg,
                shape = RoundedCornerShape(10.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier.padding(8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    OutlinedTextField(
                        value = promoInput,
                        onValueChange = { promoInput = it },
                        placeholder = { Text("Code Promo (ex: DIESEL2026)", fontSize = 11.sp, color = DieselTextMuted) },
                        colors = OutlinedTextFieldDefaults.colors(
                            focusedBorderColor = DieselAccentGold,
                            unfocusedBorderColor = DieselBorder,
                            focusedTextColor = DieselTextPrimary,
                            unfocusedTextColor = DieselTextPrimary
                        ),
                        modifier = Modifier.weight(1f),
                        singleLine = true
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Button(
                        onClick = {
                            val applied = PreferencesRepository.applyPromoCode(promoInput)
                            promoMessage = if (applied) "✅ -50% appliqué avec succès !" else "❌ Code promo invalide."
                        },
                        colors = ButtonDefaults.buttonColors(containerColor = DieselAccentGold, contentColor = DieselDarkBackground),
                        shape = RoundedCornerShape(8.dp)
                    ) {
                        Text("Valider", fontWeight = FontWeight.Black, fontSize = 11.sp)
                    }
                }
            }
            if (promoMessage != null) {
                Text(
                    text = promoMessage ?: "",
                    color = if (promoMessage?.startsWith("✅") == true) DieselAccentGreen else DieselAccentRed,
                    fontSize = 11.sp,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier.padding(start = 4.dp, top = 4.dp)
                )
            }
        }

        // Payment Methods Selector
        item {
            Text(
                text = "Mode de Paiement Sécurisé :",
                color = DieselTextPrimary,
                fontWeight = FontWeight.Bold,
                fontSize = 12.sp
            )
            Spacer(modifier = Modifier.height(6.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                PaymentChip("Google Play", selectedPaymentMethod == "google_play") { selectedPaymentMethod = "google_play" }
                PaymentChip("Carte Bancaire", selectedPaymentMethod == "card") { selectedPaymentMethod = "card" }
                PaymentChip("Mobile Money", selectedPaymentMethod == "momo") { selectedPaymentMethod = "momo" }
            }
        }

        // Activate / Checkout Button
        item {
            val currentPlan = FootballDataProvider.SUBSCRIPTION_PLANS.first { it.id == selectedPlanId }
            Button(
                onClick = { onActivatePlan(currentPlan) },
                colors = ButtonDefaults.buttonColors(
                    containerColor = DieselAccentGold,
                    contentColor = DieselDarkBackground
                ),
                shape = RoundedCornerShape(12.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .height(48.dp)
            ) {
                Text(
                    text = "S'ABONNER MAINTENANT (${currentPlan.durationTitle})",
                    fontWeight = FontWeight.Black,
                    fontSize = 13.sp
                )
            }
        }
    }
}

@Composable
private fun PaymentChip(title: String, isSelected: Boolean, onClick: () -> Unit) {
    Surface(
        color = if (isSelected) DieselAccentCyan.copy(alpha = 0.15f) else DieselCardBg,
        shape = RoundedCornerShape(8.dp),
        border = androidx.compose.foundation.BorderStroke(1.dp, if (isSelected) DieselAccentCyan else DieselBorder),
        modifier = Modifier.clickable { onClick() }
    ) {
        Text(
            text = title,
            color = if (isSelected) DieselAccentCyan else DieselTextSecondary,
            fontWeight = FontWeight.Bold,
            fontSize = 11.sp,
            modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp)
        )
    }
}
