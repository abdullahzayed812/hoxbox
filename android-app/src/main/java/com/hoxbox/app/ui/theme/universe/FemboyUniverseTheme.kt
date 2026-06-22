package com.hoxbox.app.ui.theme.universe

import androidx.compose.ui.graphics.Color

/**
 * HOXBOX - Femboy Universe Colors
 * Neko Cyber Theme
 */
object FemboyUniverseColors {
    // Primary Colors
    val Primary = Color(0xFF8B5CF6)
    val PrimaryDark = Color(0xFF7C3AED)
    val Secondary = Color(0xFFA855F7)
    val Accent = Color(0xFFC084FC)
    
    // Background Colors
    val Background = Color(0xFF1a1a2e)
    val Surface = Color(0xFF2d1b4e)
    val SurfaceVariant = Color(0xFF3d2b5e)
    
    // Text Colors
    val OnPrimary = Color.White
    val OnSecondary = Color(0xFFE9D5FF)
    val OnBackground = Color(0xFFE9D5FF)
    val OnSurface = Color(0xFFE9D5FF)
    val TextSecondary = Color(0xFFA78BFA)
    
    // Glow & Effects
    val GlowColor = Color(0xFF8B5CF6)
    val NeonParticle = Color(0xFFA855F7)
    val CatEmoji = Color(0xFFEC4899)
    
    // Gradient Colors
    val GradientStart = Color(0xFF8B5CF6)
    val GradientEnd = Color(0xFFA855F7)
    
    // Button Colors
    val ButtonPrimary = Color(0xFF8B5CF6)
    val ButtonSecondary = Color(0xFF2d1b4e)
    val ButtonCyber = Color(0xFFEC4899)
    
    // Card Colors
    val CardBackground = Color(0xFF2d1b4e)
    val CardBorder = Color(0xFF8B5CF6)
    
    // Error/Success
    val Error = Color(0xFFF87171)
    val Success = Color(0xFF4ADE80)
    
    // Mascot
    val MascotEmoji = "😺👑"
}

/**
 * Femboy Universe Typography
 */
object FemboyUniverseTypography {
    val DisplayLarge = "SpaceGrotesk"
    val DisplayMedium = "SpaceGrotesk"
    val TitleLarge = "SpaceGrotesk"
    val BodyLarge = "SpaceGrotesk"
}

/**
 * Femboy Universe Animation Durations
 */
object FemboyUniverseAnimation {
    const val Fast = 120
    const val Normal = 250
    const val Slow = 450
    const val Epic = 750
}

/**
 * Femboy Universe Particle Configuration
 */
object FemboyUniverseParticles {
    val NeonColors = listOf(
        Color(0xFF8B5CF6),
        Color(0xFFA855F7),
        Color(0xFFC084FC),
        Color(0xFFEC4899)
    )
    val CatColors = listOf(
        Color(0xFFEC4899),
        Color(0xFFF472B6),
        Color(0xFFFF69B4)
    )
    const val DefaultCount = 20
    const val CelebrationCount = 45
}