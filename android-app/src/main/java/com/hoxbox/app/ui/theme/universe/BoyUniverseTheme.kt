package com.hoxbox.app.ui.theme.universe

import androidx.compose.ui.graphics.Color

/**
 * HOXBOX - Boy Universe Colors
 * Cyber Hero Anime Theme
 */
object BoyUniverseColors {
    // Primary Colors
    val Primary = Color(0xFF3B82F6)
    val PrimaryDark = Color(0xFF1E40AF)
    val Secondary = Color(0xFF00D4FF)
    val Accent = Color(0xFFFFD700)
    
    // Background Colors
    val Background = Color(0xFF0f172a)
    val Surface = Color(0xFF1e3a5f)
    val SurfaceVariant = Color(0xFF1E293B)
    
    // Text Colors
    val OnPrimary = Color.White
    val OnSecondary = Color.White
    val OnBackground = Color.White
    val OnSurface = Color.White
    val TextSecondary = Color(0xFF94a3b8)
    
    // Glow & Effects
    val GlowColor = Color(0xFF00D4FF)
    val EnergyParticle = Color(0xFF00D4FF)
    val ElectricTrail = Color(0xFF60A5FA)
    
    // Gradient Colors
    val GradientStart = Color(0xFF3B82F6)
    val GradientEnd = Color(0xFF00D4FF)
    
    // Button Colors
    val ButtonPrimary = Color(0xFF3B82F6)
    val ButtonSecondary = Color(0xFF1e3a5f)
    val ButtonHero = Color(0xFFFFD700)
    
    // Card Colors
    val CardBackground = Color(0xFF1e3a5f)
    val CardBorder = Color(0xFF00D4FF)
    
    // Error/Success
    val Error = Color(0xFFEF4444)
    val Success = Color(0xFF22C55E)
    
    // Mascot
    val MascotEmoji = "⚡🦸"
}

/**
 * Boy Universe Typography
 */
object BoyUniverseTypography {
    val DisplayLarge = "Inter"
    val DisplayMedium = "Inter"
    val TitleLarge = "Inter"
    val BodyLarge = "Inter"
}

/**
 * Boy Universe Animation Durations
 */
object BoyUniverseAnimation {
    const val Fast = 150
    const val Normal = 300
    const val Slow = 500
    const val Epic = 800
}

/**
 * Boy Universe Particle Configuration
 */
object BoyUniverseParticles {
    val EnergyColors = listOf(
        Color(0xFF00D4FF),
        Color(0xFF3B82F6),
        Color(0xFFFFD700),
        Color(0xFF60A5FA)
    )
    const val DefaultCount = 20
    const val CelebrationCount = 40
}