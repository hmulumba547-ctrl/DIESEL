package com.example.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import com.example.data.model.FootballMatch
import com.example.ui.theme.*

@Composable
fun SearchDialog(
    allMatches: List<FootballMatch>,
    onDismiss: () -> Unit,
    onMatchSelected: (FootballMatch) -> Unit
) {
    var searchQuery by remember { mutableStateOf("") }

    val filtered = remember(searchQuery) {
        if (searchQuery.isBlank()) allMatches
        else allMatches.filter {
            it.homeTeam.name.contains(searchQuery, ignoreCase = true) ||
            it.awayTeam.name.contains(searchQuery, ignoreCase = true) ||
            it.league.name.contains(searchQuery, ignoreCase = true) ||
            it.homeTeam.code.contains(searchQuery, ignoreCase = true) ||
            it.awayTeam.code.contains(searchQuery, ignoreCase = true)
        }
    }

    Dialog(
        onDismissRequest = onDismiss,
        properties = DialogProperties(usePlatformDefaultWidth = false)
    ) {
        Surface(
            color = DieselDarkBackground,
            modifier = Modifier
                .fillMaxSize()
                .padding(16.dp),
            shape = RoundedCornerShape(16.dp),
            border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorderBright)
        ) {
            Column(modifier = Modifier.padding(16.dp)) {
                // Header Search Input
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    OutlinedTextField(
                        value = searchQuery,
                        onValueChange = { searchQuery = it },
                        placeholder = { Text("Rechercher un match, équipe...", color = DieselTextMuted, fontSize = 13.sp) },
                        leadingIcon = {
                            Icon(imageVector = Icons.Default.Search, contentDescription = null, tint = DieselAccentGold)
                        },
                        colors = OutlinedTextFieldDefaults.colors(
                            focusedBorderColor = DieselAccentGold,
                            unfocusedBorderColor = DieselBorder,
                            focusedTextColor = DieselTextPrimary,
                            unfocusedTextColor = DieselTextPrimary
                        ),
                        singleLine = true,
                        modifier = Modifier.weight(1f)
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    IconButton(onClick = onDismiss) {
                        Icon(imageVector = Icons.Default.Close, contentDescription = "Fermer", tint = DieselTextPrimary)
                    }
                }

                Spacer(modifier = Modifier.height(12.dp))
                Text(
                    text = "${filtered.size} résultat(s)",
                    color = DieselTextSecondary,
                    fontSize = 11.sp,
                    fontWeight = FontWeight.Bold
                )
                Spacer(modifier = Modifier.height(8.dp))

                LazyColumn(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    items(filtered) { match ->
                        Surface(
                            color = DieselCardBg,
                            shape = RoundedCornerShape(10.dp),
                            border = androidx.compose.foundation.BorderStroke(1.dp, DieselBorder),
                            modifier = Modifier
                                .fillMaxWidth()
                                .clickable {
                                    onMatchSelected(match)
                                    onDismiss()
                                }
                        ) {
                            Row(
                                modifier = Modifier.padding(12.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Column(modifier = Modifier.weight(1f)) {
                                    Text(
                                        text = "${match.league.countryFlag} ${match.league.name}",
                                        color = DieselTextMuted,
                                        fontSize = 10.sp
                                    )
                                    Spacer(modifier = Modifier.height(2.dp))
                                    Text(
                                        text = "${match.homeTeam.name} vs ${match.awayTeam.name}",
                                        color = DieselTextPrimary,
                                        fontWeight = FontWeight.Bold,
                                        fontSize = 13.sp
                                    )
                                    Text(
                                        text = "Tip : ${match.synthesis.mainPredictionTitle} (@${match.synthesis.mainPredictionOdds})",
                                        color = DieselAccentGold,
                                        fontSize = 11.sp
                                    )
                                }
                                Text(
                                    text = match.matchDateTime,
                                    color = DieselAccentCyan,
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 11.sp
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}
