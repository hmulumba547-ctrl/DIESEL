package com.example.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable

private val DarkColorScheme = darkColorScheme(
    primary = DieselAccentGold,
    onPrimary = DieselDarkBackground,
    primaryContainer = DieselCardBgElevated,
    onPrimaryContainer = DieselAccentGold,
    secondary = DieselAccentCyan,
    onSecondary = DieselDarkBackground,
    secondaryContainer = DieselCardBgElevated,
    onSecondaryContainer = DieselAccentCyan,
    tertiary = DieselAccentGreen,
    onTertiary = DieselDarkBackground,
    background = DieselDarkBackground,
    onBackground = DieselTextPrimary,
    surface = DieselSurfaceDark,
    onSurface = DieselTextPrimary,
    surfaceVariant = DieselCardBg,
    onSurfaceVariant = DieselTextSecondary,
    outline = DieselBorder,
    outlineVariant = DieselBorderBright
)

private val LightColorScheme = lightColorScheme(
    primary = DieselAccentOrange,
    onPrimary = DieselLightBackground,
    primaryContainer = DieselBorderLight,
    onPrimaryContainer = DieselAccentOrange,
    secondary = DieselAccentBlue,
    onSecondary = DieselLightBackground,
    secondaryContainer = DieselBorderLight,
    onSecondaryContainer = DieselAccentBlue,
    tertiary = DieselAccentGreen,
    onTertiary = DieselLightBackground,
    background = DieselLightBackground,
    onBackground = DieselTextPrimaryLight,
    surface = DieselSurfaceLight,
    onSurface = DieselTextPrimaryLight,
    surfaceVariant = DieselCardLight,
    onSurfaceVariant = DieselTextSecondaryLight,
    outline = DieselBorderLight,
    outlineVariant = DieselBorderLight
)

@Composable
fun DieselTheme(
    darkTheme: Boolean = true, // Default to dark sports aesthetic
    content: @Composable () -> Unit
) {
    val colorScheme = if (darkTheme) DarkColorScheme else LightColorScheme

    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography,
        content = content
    )
}
