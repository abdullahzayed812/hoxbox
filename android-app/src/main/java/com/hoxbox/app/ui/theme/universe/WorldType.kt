package com.hoxbox.app.ui.theme.universe

import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.compositionLocalOf
import androidx.compose.ui.graphics.Color

/**
 * HOXBOX - World Type Enum
 */
enum class WorldType {
    BOY,
    GIRL,
    FEMBOY
}

/**
 * World Context for runtime theme switching
 */
val LocalWorldType = compositionLocalOf { WorldType.FEMBOY }

/**
 * Universe Theme Provider
 */
@Composable
fun UniverseThemeProvider(
    worldType: WorldType,
    content: @Composable () -> Unit
) {
    CompositionLocalProvider(LocalWorldType provides worldType) {
        content()
    }
}

/**
 * Get colors for current world
 */
fun getWorldColors(worldType: WorldType): WorldColors {
    return when (worldType) {
        WorldType.BOY -> BoyWorldColors
        WorldType.GIRL -> GirlWorldColors
        WorldType.FEMBOY -> FemboyWorldColors
    }
}

/**
 * World Colors Data Class
 */
data class WorldColors(
    val primary: Color,
    val secondary: Color,
    val accent: Color,
    val background: Color,
    val surface: Color,
    val onPrimary: Color,
    val onBackground: Color,
    val textSecondary: Color,
    val glowColor: Color,
    val mascotEmoji: String
)

/**
 * Boy World Colors
 */
val BoyWorldColors = WorldColors(
    primary = BoyUniverseColors.Primary,
    secondary = BoyUniverseColors.Secondary,
    accent = BoyUniverseColors.Accent,
    background = BoyUniverseColors.Background,
    surface = BoyUniverseColors.Surface,
    onPrimary = BoyUniverseColors.OnPrimary,
    onBackground = BoyUniverseColors.OnBackground,
    textSecondary = BoyUniverseColors.TextSecondary,
    glowColor = BoyUniverseColors.GlowColor,
    mascotEmoji = BoyUniverseColors.MascotEmoji
)

/**
 * Girl World Colors
 */
val GirlWorldColors = WorldColors(
    primary = GirlUniverseColors.Primary,
    secondary = GirlUniverseColors.Secondary,
    accent = GirlUniverseColors.Accent,
    background = GirlUniverseColors.Background,
    surface = GirlUniverseColors.Surface,
    onPrimary = GirlUniverseColors.OnPrimary,
    onBackground = GirlUniverseColors.OnBackground,
    textSecondary = GirlUniverseColors.TextSecondary,
    glowColor = GirlUniverseColors.GlowColor,
    mascotEmoji = GirlUniverseColors.MascotEmoji
)

/**
 * Femboy World Colors
 */
val FemboyWorldColors = WorldColors(
    primary = FemboyUniverseColors.Primary,
    secondary = FemboyUniverseColors.Secondary,
    accent = FemboyUniverseColors.Accent,
    background = FemboyUniverseColors.Background,
    surface = FemboyUniverseColors.Surface,
    onPrimary = FemboyUniverseColors.OnPrimary,
    onBackground = FemboyUniverseColors.OnBackground,
    textSecondary = FemboyUniverseColors.TextSecondary,
    glowColor = FemboyUniverseColors.GlowColor,
    mascotEmoji = FemboyUniverseColors.MascotEmoji
)