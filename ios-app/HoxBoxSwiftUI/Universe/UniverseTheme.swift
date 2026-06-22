import SwiftUI

// MARK: - World Type
enum WorldType: String, CaseIterable {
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
}

// MARK: - Boy Universe Colors
struct BoyUniverseColors {
    static let primary = Color(red: 0.227, green: 0.510, blue: 0.965)       // #3B82F6
    static let secondary = Color(red: 0.0, green: 0.831, blue: 1.0)         // #00D4FF
    static let accent = Color(red: 1.0, green: 0.843, blue: 0.0)              // #FFD700
    static let background = Color(red: 0.059, green: 0.090, blue: 0.165)     // #0f172a
    static let surface = Color(red: 0.118, green: 0.227, blue: 0.373)        // #1e3a5f
    static let textSecondary = Color(red: 0.580, green: 0.639, blue: 0.722)  // #94a3b8
    static let glow = Color(red: 0.0, green: 0.831, blue: 1.0).opacity(0.6)
}

// MARK: - Girl Universe Colors
struct GirlUniverseColors {
    static let primary = Color(red: 0.925, green: 0.282, blue: 0.600)       // #EC4899
    static let secondary = Color(red: 1.0, green: 0.412, blue: 0.706)        // #FF69B4
    static let accent = Color(red: 1.0, green: 0.718, blue: 0.773)          // #FFB7C5
    static let background = Color(red: 0.992, green: 0.949, blue: 0.973)      // #FDF2F8
    static let surface = Color(red: 0.984, green: 0.812, blue: 0.910)        // #FBCFE8
    static let textSecondary = Color(red: 0.616, green: 0.090, blue: 0.302) // #9D174D
    static let glow = Color(red: 1.0, green: 0.412, blue: 0.706).opacity(0.6)
}

// MARK: - Femboy Universe Colors
struct FemboyUniverseColors {
    static let primary = Color(red: 0.545, green: 0.361, blue: 0.965)       // #8B5CF6
    static let secondary = Color(red: 0.659, green: 0.333, blue: 0.969)     // #A855F7
    static let accent = Color(red: 0.753, green: 0.518, blue: 0.988)        // #C084FC
    static let background = Color(red: 0.102, green: 0.102, blue: 0.180)     // #1a1a2e
    static let surface = Color(red: 0.176, green: 0.106, blue: 0.306)         // #2d1b4e
    static let textSecondary = Color(red: 0.655, green: 0.545, blue: 0.980)  // #A78BFA
    static let glow = Color(red: 0.545, green: 0.361, blue: 0.965).opacity(0.6)
}

// MARK: - Universe Colors Protocol
protocol UniverseColors {
    var primary: Color { get }
    var secondary: Color { get }
    var accent: Color { get }
    var background: Color { get }
    var surface: Color { get }
    var textSecondary: Color { get }
    var glow: Color { get }
}

extension WorldType {
    var colors: UniverseColors.Type {
        switch self {
        case .boy: return BoyColors.self
        case .girl: return GirlColors.self
        case .femboy: return FemboyColors.self
        }
    }
}

// MARK: - Color Accessors
struct BoyColors: UniverseColors {
    static let primary = BoyUniverseColors.primary
    static let secondary = BoyUniverseColors.secondary
    static let accent = BoyUniverseColors.accent
    static let background = BoyUniverseColors.background
    static let surface = BoyUniverseColors.surface
    static let textSecondary = BoyUniverseColors.textSecondary
    static let glow = BoyUniverseColors.glow
}

struct GirlColors: UniverseColors {
    static let primary = GirlUniverseColors.primary
    static let secondary = GirlUniverseColors.secondary
    static let accent = GirlUniverseColors.accent
    static let background = GirlUniverseColors.background
    static let surface = GirlUniverseColors.surface
    static let textSecondary = GirlUniverseColors.textSecondary
    static let glow = GirlUniverseColors.glow
}

struct FemboyColors: UniverseColors {
    static let primary = FemboyUniverseColors.primary
    static let secondary = FemboyUniverseColors.secondary
    static let accent = FemboyUniverseColors.accent
    static let background = FemboyUniverseColors.background
    static let surface = FemboyUniverseColors.surface
    static let textSecondary = FemboyUniverseColors.textSecondary
    static let glow = FemboyUniverseColors.glow
}

// MARK: - Universe Environment
struct UniverseEnvironmentKey: EnvironmentKey {
    static let defaultValue: WorldType = .femboy
}

extension EnvironmentValues {
    var currentUniverse: WorldType {
        get { self[UniverseEnvironmentKey.self] }
        set { self[UniverseEnvironmentKey.self] = newValue }
    }
}

// MARK: - Universe View Modifier
struct UniverseModifier: ViewModifier {
    let world: WorldType
    
    var backgroundColor: Color {
        switch world {
        case .boy: return BoyUniverseColors.background
        case .girl: return GirlUniverseColors.background
        case .femboy: return FemboyUniverseColors.background
        }
    }
    
    var primaryColor: Color {
        switch world {
        case .boy: return BoyUniverseColors.primary
        case .girl: return GirlUniverseColors.primary
        case .femboy: return FemboyUniverseColors.primary
        }
    }
    
    func body(content: Content) -> some View {
        content
            .environment(\.currentUniverse, world)
    }
}

extension View {
    func universe(_ world: WorldType) -> some View {
        modifier(UniverseModifier(world: world))
    }
}