import SwiftUI

// MARK: - UNIFIED THEME SYSTEM
// Consolidates ThemeEngine + UniverseTheme into ONE system

// MARK: - World Type (Unified)
enum WorldType: String, CaseIterable, Codable {
    case boy = "boy"
    case girl = "girl"
    case femboy = "femboy"

    var displayName: String {
        switch self {
        case .boy: return "Cyber Hero"
        case .girl: return "Kawaii Princess"
        case .femboy: return "Neko Prince"
        }
    }

    var mascotEmoji: String {
        switch self {
        case .boy: return "⚡🦸"
        case .girl: return "🌸👑"
        case .femboy: return "😺💜"
        }
    }

    var colors: ThemeColors {
        switch self {
        case .boy: return BoyThemeColors
        case .girl: return GirlThemeColors
        case .femboy: return FemboyThemeColors
        }
    }
}

// MARK: - Theme Colors (Unified)
struct ThemeColors {
    let primary: Color
    let secondary: Color
    let accent: Color
    let background: Color
    let surface: Color
    let textPrimary: Color
    let textSecondary: Color
    let glow: Color
    let gradient: [Color]

    init(primary: Color, secondary: Color, accent: Color, background: Color, surface: Color, textPrimary: Color, textSecondary: Color, glow: Color? = nil, gradient: [Color]? = nil) {
        self.primary = primary
        self.secondary = secondary
        self.accent = accent
        self.background = background
        self.surface = surface
        self.textPrimary = textPrimary
        self.textSecondary = textSecondary
        self.glow = glow ?? primary.opacity(0.6)
        self.gradient = gradient ?? [primary, secondary]
    }
}

// MARK: - Boy Theme Colors
let BoyThemeColors = ThemeColors(
    primary: Color(red: 0.227, green: 0.510, blue: 0.965),      // #3B82F6
    secondary: Color(red: 0.0, green: 0.831, blue: 1.0),        // #00D4FF
    accent: Color(red: 1.0, green: 0.843, blue: 0.0),           // #FFD700
    background: Color(red: 0.059, green: 0.090, blue: 0.165),     // #0f172a
    surface: Color(red: 0.118, green: 0.227, blue: 0.373),       // #1e3a5f
    textPrimary: .white,
    textSecondary: Color(red: 0.580, green: 0.639, blue: 0.722)   // #94a3b8
)

// MARK: - Girl Theme Colors
let GirlThemeColors = ThemeColors(
    primary: Color(red: 0.925, green: 0.282, blue: 0.600),       // #EC4899
    secondary: Color(red: 1.0, green: 0.412, blue: 0.706),      // #FF69B4
    accent: Color(red: 1.0, green: 0.718, blue: 0.773),          // #FFB7C5
    background: Color(red: 0.992, green: 0.949, blue: 0.973),    // #FDF2F8
    surface: Color(red: 0.984, green: 0.812, blue: 0.910),       // #FBCFE8
    textPrimary: Color(red: 0.353, green: 0.059, blue: 0.361),   // #5A0F5C
    textSecondary: Color(red: 0.616, green: 0.090, blue: 0.302)  // #9D174D
)

// MARK: - Femboy Theme Colors
let FemboyThemeColors = ThemeColors(
    primary: Color(red: 0.545, green: 0.361, blue: 0.965),       // #8B5CF6
    secondary: Color(red: 0.761, green: 0.545, blue: 0.965),    // #C084FC
    accent: Color(red: 0.949, green: 0.871, blue: 0.992),        // #F0E6FF
    background: Color(red: 0.071, green: 0.059, blue: 0.110),   // #120F1C
    surface: Color(red: 0.145, green: 0.110, blue: 0.247),      // #251C3F
    textPrimary: .white,
    textSecondary: Color(red: 0.702, green: 0.659, blue: 0.847)  // #B3A8D8
)

// MARK: - Legacy Aliases (for backward compatibility)
typealias BoyUniverseColors = ThemeColors
typealias GirlUniverseColors = ThemeColors
typealias FemboyUniverseColors = ThemeColors

// MARK: - Theme Engine (Unified)
class ThemeEngine {
    static let shared = ThemeEngine()
    
    private init() {}
    
    func colors(for world: WorldType) -> ThemeColors {
        return world.colors
    }
    
    func colorsForBoy() -> ThemeColors { BoyThemeColors }
    func colorsForGirl() -> ThemeColors { GirlThemeColors }
    func colorsForFemboy() -> ThemeColors { FemboyThemeColors }
}

