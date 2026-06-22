/**
 * HOXBOX Android - Core UI Module
 * Reusable UI components and theming
 */

package com.hoxbox.app.core.ui

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

// HOXBOX Theme Colors
object HoxColors {
    val BoyPrimary = Color(0xFF2563EB)
    val BoySecondary = Color(0xFF1E40AF)
    val BoyBackground = Color(0xFF0F172A)
    val BoySurface = Color(0xFF1E293B)
    
    val GirlPrimary = Color(0xFFEC4899)
    val GirlSecondary = Color(0xFFDB2777)
    val GirlBackground = Color(0xFF831843)
    val GirlSurface = Color(0xFFBE185D)
    
    val FemboyPrimary = Color(0xFF8B5CF6)
    val FemboySecondary = Color(0xFF7C3AED)
    val FemboyBackground = Color(0xFF1E1B4B)
    val FemboySurface = Color(0xFF312E81)
}

// Theme type
enum class HoxThemeType { BOY, GIRL, FEMBOY }

// Dark theme color scheme
private val DarkColorScheme = darkColorScheme(
    primary = HoxColors.FemboyPrimary,
    secondary = HoxColors.FemboySecondary,
    background = HoxColors.FemboyBackground,
    surface = HoxColors.FemboySurface,
    onPrimary = Color.White,
    onSecondary = Color.White,
    onBackground = Color.White,
    onSurface = Color.White
)

// HOXBOX Theme
@Composable
fun HoxBoxTheme(
    theme: HoxThemeType = HoxThemeType.FEMBOY,
    content: @Composable () -> Unit
) {
    val colors = when (theme) {
        HoxThemeType.BOY -> darkColorScheme(
            primary = HoxColors.BoyPrimary,
            secondary = HoxColors.BoySecondary,
            background = HoxColors.BoyBackground,
            surface = HoxColors.BoySurface
        )
        HoxThemeType.GIRL -> darkColorScheme(
            primary = HoxColors.GirlPrimary,
            secondary = HoxColors.GirlSecondary,
            background = HoxColors.GirlBackground,
            surface = HoxColors.GirlSurface
        )
        HoxThemeType.FEMBOY -> darkColorScheme(
            primary = HoxColors.FemboyPrimary,
            secondary = HoxColors.FemboySecondary,
            background = HoxColors.FemboyBackground,
            surface = HoxColors.FemboySurface
        )
    }
    
    MaterialTheme(
        colorScheme = colors,
        typography = Typography(),
        content = content
    )
}

// Loading Indicator
@Composable
fun LoadingIndicator(
    modifier: androidx.compose.ui.Modifier = androidx.compose.ui.Modifier
) {
    androidx.compose.foundation.layout.Box(
        modifier = modifier,
        contentAlignment = androidx.compose.ui.Alignment.Center
    ) {
        CircularProgressIndicator(
            color = MaterialTheme.colorScheme.primary
        )
    }
}

// Error Message
@Composable
fun ErrorMessage(
    message: String,
    onRetry: (() -> Unit)? = null,
    modifier: androidx.compose.ui.Modifier = androidx.compose.ui.Modifier
) {
    androidx.compose.foundation.layout.Column(
        modifier = modifier,
        horizontalAlignment = androidx.compose.ui.Alignment.CenterHorizontally,
        verticalArrangement = androidx.compose.foundation.layout.Arrangement.Center
    ) {
        Text(
            text = message,
            style = MaterialTheme.typography.bodyMedium,
            color = MaterialTheme.colorScheme.error
        )
        onRetry?.let {
            androidx.compose.material3.TextButton(onClick = it) {
                Text("Retry")
            }
        }
    }
}

// Empty State
@Composable
fun EmptyState(
    icon: String,
    title: String,
    message: String,
    modifier: androidx.compose.ui.Modifier = androidx.compose.ui.Modifier
) {
    androidx.compose.foundation.layout.Column(
        modifier = modifier,
        horizontalAlignment = androidx.compose.ui.Alignment.CenterHorizontally,
        verticalArrangement = androidx.compose.foundation.layout.Arrangement.Center
    ) {
        Text(
            text = icon,
            style = androidx.compose.material3.MaterialTheme.typography.displayMedium
        )
        androidx.compose.foundation.layout.Spacer(modifier = androidx.compose.ui.Modifier.height(16.dp))
        Text(
            text = title,
            style = MaterialTheme.typography.titleLarge
        )
        Text(
            text = message,
            style = MaterialTheme.typography.bodyMedium,
            color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.6f)
        )
    }
}

// HOXBOX Card
@Composable
fun HoxCard(
    modifier: androidx.compose.ui.Modifier = androidx.compose.ui.Modifier,
    onClick: (() -> Unit)? = null,
    content: @Composable () -> Unit
) {
    if (onClick != null) {
        androidx.compose.material3.Card(
            onClick = onClick,
            modifier = modifier,
            colors = CardDefaults.cardColors(
                containerColor = MaterialTheme.colorScheme.surface
            )
        ) {
            androidx.compose.foundation.layout.padding(16.dp) {
                content()
            }
        }
    } else {
        androidx.compose.material3.Card(
            modifier = modifier,
            colors = CardDefaults.cardColors(
                containerColor = MaterialTheme.colorScheme.surface
            )
        ) {
            androidx.compose.foundation.layout.padding(16.dp) {
                content()
            }
        }
    }
}

// Premium Badge
@Composable
fun PremiumBadge(modifier: androidx.compose.ui.Modifier = androidx.compose.ui.Modifier) {
    Surface(
        modifier = modifier,
        color = androidx.compose.ui.graphics.Color(0xFFFFD700),
        shape = androidx.compose.foundation.shape.RoundedCornerSize(4.dp)
    ) {
        androidx.compose.foundation.layout.padding(horizontal = 8.dp, vertical = 4.dp) {
            Text(
                text = "VIP",
                style = MaterialTheme.typography.labelSmall,
                color = androidx.compose.ui.graphics.Color.Black,
                fontWeight = androidx.compose.ui.text.font.FontWeight.Bold
            )
        }
    }
}

// Coin Badge
@Composable
fun CoinBadge(
    amount: Int,
    modifier: androidx.compose.ui.Modifier = androidx.compose.ui.Modifier
) {
    Surface(
        modifier = modifier,
        color = androidx.compose.ui.graphics.Color(0xFFFFA500).copy(alpha = 0.2f),
        shape = androidx.compose.foundation.shape.RoundedCornerSize(8.dp)
    ) {
        androidx.compose.foundation.layout.Row(
            modifier = androidx.compose.ui.Modifier.padding(horizontal = 8.dp, vertical = 4.dp),
            verticalAlignment = androidx.compose.ui.Alignment.CenterVertically
        ) {
            Text(text = "💰")
            androidx.compose.foundation.layout.Spacer(modifier = androidx.compose.ui.Modifier.width(4.dp))
            Text(
                text = "$amount",
                style = MaterialTheme.typography.labelMedium,
                color = androidx.compose.ui.graphics.Color(0xFFFFA500)
            )
        }
    }
}