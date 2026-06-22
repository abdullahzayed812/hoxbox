package com.hoxbox.app.ui.theme.universe

import androidx.compose.ui.graphics.Color

/**
 * HOXBOX - Girl Universe Colors
 * Kawaii Fantasy Theme
 */
object GirlUniverseColors {
    // Primary Colors
    val Primary = Color(0xFFEC4899)
    val PrimaryDark = Color(0xFFDB2777)
    val Secondary = Color(0xFFFF69B4)
    val Accent = Color(0xFFFFB7C5)
    
    // Background Colors
    val Background = Color(0xFFFDF2F8)
    val Surface = Color(0xFFFBCFE8)
    val SurfaceVariant = Color(0xFFF9A8D4)
    
    // Text Colors
    val OnPrimary = Color.White
    val OnSecondary = Color(0xFF831843)
    val OnBackground = Color(0xFF831843)
    val OnSurface = Color(0xFF9D174D)
    val TextSecondary = Color(0xFF9D174D)
    
    // Glow & Effects
    val GlowColor = Color(0xFFFF69B4)
    val SakuraPetal = Color(0xFFFF69B4)
    val HeartColor = Color(0xFFEC4899)
    
    // Gradient Colors
    val GradientStart = Color(0xFFFF69B4)
    val GradientEnd = Color(0xFFEC4899)
    
    // Button Colors
    val ButtonPrimary = Color(0xFFFF69B4)
    val ButtonSecondary = Color(0xFFFBCFE8)
    val ButtonMagical = Color(0xFFF472B6)
    
    // Card Colors
    val CardBackground = Color(0xFFFFF0F3)
    val CardBorder = Color(0xFFFF69B4)
    
    // Error/Success
    val Error = Color(0xFFDC2626)
    val Success = Color(0xFF16A34A)
    
    // Mascot
    val MascotEmoji = "🌸👑"
}

/**
 * Girl Universe Typography
 */
object GirlUniverseTypography {
    val DisplayLarge = "Quicksand"
    val DisplayMedium = "Quicksand"
    val TitleLarge = "Quicksand"
    val BodyLarge = "Quicksand"
}

/**
 * Girl Universe Animation Durations
 */
object GirlUniverseAnimation {
    const val Fast = 200
    const val Normal = 400
    const val Slow = 600
    const val Epic = 1000
}

/**
 * Girl Universe Particle Configuration
 */
object GirlUniverseParticles {
    val SakuraColors = listOf(
        Color(0xFFFF69B4),
        Color(0xFFFBCFE8),
        Color(0xFFFFB7C5),
        Color(0xFFF9A8D4)
    )
    val HeartColors = listOf(
        Color(0xFFEC4899),
        Color(0xFFFF69B4),
        Color(0xFFF472B6)
    )
    const val DefaultCount = 25
    const val CelebrationCount = 50
}