import SwiftUI

@main
struct HoxBoxApp: App {
    @StateObject var worldManager = WorldManager()
    @StateObject var navigationManager = NavigationManager()
    @StateObject var coinService = CoinService.shared
    
    var body: some Scene {
        WindowGroup {
            ZStack {
                WorldBackground()
                WeatherView()
                MainContent()
                VStack { Spacer(); CustomTabBar() }
                if worldManager.isTransitioning {
                    TransitionOverlay()
                }
            }
            .preferredColorScheme(.dark)
        }
    }
}

// MARK: - World Manager
class WorldManager: ObservableObject {
    @Published var currentWorld: World = .classic
    @Published var currentWeather: WeatherType = .clear
    @Published var isTransitioning = false
    @Published var cinematicMode = true
    
    enum WeatherType: String, CaseIterable {
        case clear, rain, snow, storm, cherryBlossoms, neonRain
    }
    
    enum World: String, CaseIterable {
        case classic, boy, girl, femboy
        
        var primaryColor: Color {
            switch self {
            case .classic: return Color(hex: "#E50914")
            case .boy: return Color(hex: "#00BFFF")
            case .girl: return Color(hex: "#FF9ECB")
            case .femboy: return Color(hex: "#E53935")
            }
        }
        
        var secondaryColor: Color {
            switch self {
            case .classic: return Color(hex: "#B20710")
            case .boy: return Color(hex: "#FFEA00")
            case .girl: return Color(hex: "#FFD700")
            case .femboy: return Color(hex: "#FF69B4")
            }
        }
        
        var backgroundColor: Color {
            switch self {
            case .classic: return Color(hex: "#0D0D0D")
            case .boy: return Color(hex: "#0A0A1A")
            case .girl: return Color(hex: "#1A0A1A")
            case .femboy: return Color(hex: "#1A0A0A")
            }
        }
        
        var gradientColors: [Color] {
            switch self {
            case .classic: return [Color(hex: "#0D0D0D"), Color(hex: "#1A1A1A"), Color(hex: "#2D2D2D")]
            case .boy: return [Color(hex: "#0A0A1A"), Color(hex: "#1A1A3A"), Color(hex: "#2A2A5A")]
            case .girl: return [Color(hex: "#1A0A1A"), Color(hex: "#2A102A"), Color(hex: "#3A1535")]
            case .femboy: return [Color(hex: "#1A0A0A"), Color(hex: "#2A1010"), Color(hex: "#3A1515")]
            }
        }
        
        var particleColor: Color {
            switch self {
            case .classic: return Color.yellow
            case .boy: return Color(hex: "#00BFFF")
            case .girl: return Color(hex: "#FFB7C5")
            case .femboy: return Color(hex: "#FF69B4")
            }
        }
        
        var glowEnabled: Bool {
            switch self {
            case .classic: return true
            case .boy: return true
            case .girl: return true
            case .femboy: return true
            }
        }
        
        var vignetteEnabled: Bool { true }
        var showParticles: Bool { true }
        
        var displayName: String {
            switch self {
            case .classic: return "Classic"
            case .boy: return "Boy World"
            case .girl: return "Girl World"
            case .femboy: return "Femboy World"
            }
        }
        
        var icon: String {
            switch self {
            case .classic: return "tv.fill"
            case .boy: return "bolt.fill"
            case .girl: return "heart.fill"
            case .femboy: return "sparkles"
            }
        }
    }
    
    func switchWorld(to world: World) {
        withAnimation(.easeInOut(duration: 0.8)) {
            isTransitioning = true
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.8) {
            self.currentWorld = world
            withAnimation {
                self.isTransitioning = false
            }
        }
    }
}

// MARK: - Navigation Manager
class NavigationManager: ObservableObject {
    @Published var currentScreen: Screen = .splash
    @Published var history: [Screen] = []
    
    enum Screen: String, CaseIterable {
        case splash, onboarding, worldSelection, login, register
        case home, search, categories, seriesDetail
        case player, store, profile, settings
        case wallet, missions, achievements
        case notifications, library, companions
    }
    
    func navigate(to screen: Screen) {
        history.append(currentScreen)
        withAnimation(.easeInOut(duration: 0.3)) {
            currentScreen = screen
        }
    }
    
    func goBack() {
        if let previous = history.popLast() {
            withAnimation(.easeInOut(duration: 0.3)) {
                currentScreen = previous
            }
        }
    }
    
    func reset(to screen: Screen) {
        history = []
        currentScreen = screen
    }
}

// MARK: - World Background
struct WorldBackground: View {
    @EnvironmentObject var worldManager: WorldManager
    
    var body: some View {
        ZStack {
            LinearGradient(
                colors: worldManager.currentWorld.gradientColors,
                startPoint: .top,
                endPoint: .bottom
            )
            .ignoresSafeArea()
            
            if worldManager.currentWorld.showParticles {
                ParticleBackground()
            }
            
            if worldManager.currentWorld.vignetteEnabled {
                VignetteOverlay()
            }
            
            if worldManager.currentWorld.glowEnabled {
                GlowOverlay()
            }
        }
    }
}

struct VignetteOverlay: View {
    @State private var pulse: Double = 0.4
    var body: some View {
        RadialGradient(colors: [.clear, .black], center: .center, startRadius: 100, endRadius: 400)
            .opacity(pulse)
            .ignoresSafeArea()
            .onAppear {
                withAnimation(.easeInOut(duration: 2).repeatForever(autoreverses: true)) {
                    pulse = 0.5
                }
            }
    }
}

struct GlowOverlay: View {
    @EnvironmentObject var worldManager: WorldManager
    @State private var glowOpacity: Double = 0.2
    var body: some View {
        RadialGradient(colors: [worldManager.currentWorld.primaryColor.opacity(glowOpacity), .clear], center: .center, startRadius: 0, endRadius: 300)
            .ignoresSafeArea()
            .blur(radius: 50)
            .onAppear {
                withAnimation(.easeInOut(duration: 3).repeatForever(autoreverses: true)) {
                    glowOpacity = 0.3
                }
            }
    }
}

struct ParticleBackground: View {
    @EnvironmentObject var worldManager: WorldManager
    var body: some View {
        GeometryReader { geo in
            ForEach(0..<30, id: \.self) { _ in
                FloatingParticle(color: worldManager.currentWorld.particleColor)
            }
        }
    }
}

struct FloatingParticle: View {
    @State private var offset: CGFloat = -100
    @State private var opacity: Double = 0.5
    let color: Color
    
    var body: some View {
        Circle()
            .fill(color)
            .frame(width: CGFloat.random(in: 2...6), height: CGFloat.random(in: 2...6))
            .opacity(opacity)
            .offset(y: offset)
            .onAppear {
                let duration = Double.random(in: 5...10)
                withAnimation(.linear(duration: duration).repeatForever(autoreverses: false)) {
                    offset = 900
                    opacity = 0
                }
            }
    }
}

// MARK: - Weather View
struct WeatherView: View {
    @EnvironmentObject var worldManager: WorldManager
    var body: some View {
        switch worldManager.currentWeather {
        case .rain: RainEffect()
        case .snow: SnowEffect()
        case .cherryBlossoms: CherryBlossomEffect()
        case .neonRain: NeonRainEffect()
        case .storm: StormEffect()
        default: EmptyView()
        }
    }
}

struct RainEffect: View {
    var body: some View {
        GeometryReader { geo in
            ForEach(0..<80, id: \.self) { _ in
                RainDrop()
            }
        }
    }
}

struct RainDrop: View {
    @State private var offset: CGFloat = -50
    var body: some View {
        Rectangle()
            .fill(Color.cyan.opacity(0.4))
            .frame(width: 2, height: CGFloat.random(in: 15...30))
            .offset(y: offset)
            .onAppear {
                withAnimation(.linear(duration: 0.4).repeatForever(autoreverses: false)) {
                    offset = 800
                }
            }
    }
}

struct SnowEffect: View {
    var body: some View {
        GeometryReader { geo in
            ForEach(0..<50, id: \.self) { _ in
                Snowflake()
            }
        }
    }
}

struct Snowflake: View {
    @State private var offset: CGFloat = -50
    @State private var drift: CGFloat = 0
    var body: some View {
        Text("❄")
            .font(.system(size: CGFloat.random(in: 10...20)))
            .foregroundColor(.white.opacity(0.6))
            .offset(x: drift, y: offset)
            .onAppear {
                let duration = Double.random(in: 8...15)
                withAnimation(.linear(duration: duration).repeatForever(autoreverses: false)) {
                    offset = 800
                    drift = CGFloat.random(in: -50...50)
                }
            }
    }
}

struct CherryBlossomEffect: View {
    var body: some View {
        GeometryReader { geo in
            ForEach(0..<40, id: \.self) { _ in
                Petal()
            }
        }
    }
}

struct Petal: View {
    @State private var offset: CGFloat = -50
    @State private var drift: CGFloat = 0
    var body: some View {
        Text(["🌸", "✨", "💕"].randomElement()!)
            .font(.system(size: CGFloat.random(in: 12...24)))
            .offset(x: drift, y: offset)
            .rotationEffect(.degrees(Double.random(in: 0...360)))
            .onAppear {
                let duration = Double.random(in: 10...20)
                withAnimation(.linear(duration: duration).repeatForever(autoreverses: false)) {
                    offset = 800
                    drift = CGFloat.random(in: -100...100)
                }
            }
    }
}

struct NeonRainEffect: View {
    var body: some View {
        GeometryReader { geo in
            ForEach(0..<60, id: \.self) { i in
                let color: Color = i % 2 == 0 ? Color(hex: "#00BFFF") : Color(hex: "#FF00FF")
                NeonDrop(color: color)
            }
        }
    }
}

struct NeonDrop: View {
    @State private var offset: CGFloat = -50
    let color: Color
    var body: some View {
        Rectangle()
            .fill(color)
            .frame(width: 2, height: CGFloat.random(in: 20...40))
            .shadow(color: color, radius: 5)
            .offset(y: offset)
            .onAppear {
                withAnimation(.linear(duration: 0.3).repeatForever(autoreverses: false)) {
                    offset = 800
                }
            }
    }
}

struct StormEffect: View {
    @State private var flash = false
    var body: some View {
        ZStack {
            RainEffect()
            if flash {
                Color.red.opacity(0.2)
                    .ignoresSafeArea()
            }
        }
        .onAppear {
            Timer.scheduledTimer(withTimeInterval: 3, repeats: true) { _ in
                withAnimation(.easeIn(duration: 0.05)) {
                    flash = true
                }
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.1) {
                    withAnimation(.easeOut(duration: 0.2)) {
                        flash = false
                    }
                }
            }
        }
    }
}

// MARK: - Main Content
struct MainContent: View {
    @EnvironmentObject var navigationManager: NavigationManager
    var body: some View {
        Group {
            switch navigationManager.currentScreen {
            case .splash: SplashScreen()
            case .onboarding: WelcomeView()
            case .worldSelection: WorldSelectionView()
            case .login: LoginView()
            case .home: HomeView()
            case .search: SearchView()
            case .seriesDetail: SeriesDetailView()
            case .player: VideoPlayerView()
            case .store: StoreView()
            case .profile: ProfileView()
            case .settings: SettingsView()
            case .wallet: WalletView()
            case .missions: MissionsView()
            case .achievements: AchievementsView()
            default: HomeView()
            }
        }
    }
}

// MARK: - Tab Bar
struct CustomTabBar: View {
    @EnvironmentObject var navigationManager: NavigationManager
    @EnvironmentObject var worldManager: WorldManager
    var body: some View {
        HStack {
            ForEach([(Screen.home, "🏠", "Home"), (.search, "🔍", "Search"), (.store, "🛒", "Store"), (.profile, "👤", "Profile")], id: \.0) { tab in
                Button {
                    navigationManager.navigate(to: tab.0)
                } label: {
                    VStack(spacing: 4) {
                        Text(tab.1)
                            .font(.title2)
                        Text(tab.2)
                            .font(.caption2)
                    }
                    .foregroundColor(navigationManager.currentScreen == tab.0 ? worldManager.currentWorld.primaryColor : .gray)
                    .padding(.horizontal, 16)
                    .padding(.vertical, 8)
                    .background(navigationManager.currentScreen == tab.0 ? worldManager.currentWorld.primaryColor.opacity(0.2) : .clear)
                    .clipShape(RoundedRectangle(cornerRadius: 12))
                }
            }
        }
        .padding(.horizontal, 20)
        .padding(.vertical, 10)
        .background(.ultraThinMaterial)
        .clipShape(RoundedRectangle(cornerRadius: 20))
        .padding(.horizontal, 20)
        .padding(.bottom, 10)
    }
}

struct TransitionOverlay: View {
    @EnvironmentObject var worldManager: WorldManager
    var body: some View {
        ZStack {
            worldManager.currentWorld.backgroundColor.ignoresSafeArea()
            ProgressView()
                .progressViewStyle(CircularProgressViewStyle(tint: worldManager.currentWorld.primaryColor))
                .scaleEffect(2)
        }
        .transition(.opacity)
    }
}

// MARK: - Splash Screen
struct SplashScreen: View {
    @EnvironmentObject var navigationManager: NavigationManager
    @EnvironmentObject var worldManager: WorldManager
    @State private var scale: CGFloat = 0.5
    @State private var opacity: Double = 0
    var body: some View {
        ZStack {
            worldManager.currentWorld.backgroundColor.ignoresSafeArea()
            
            VStack(spacing: 24) {
                Image(systemName: "play.tv.fill")
                    .font(.system(size: 80))
                    .foregroundColor(worldManager.currentWorld.primaryColor)
                    .scaleEffect(scale)
                    .opacity(opacity)
                
                Text("HOXBOX")
                    .font(.system(size: 36, weight: .black))
                    .foregroundColor(.white)
                    .opacity(opacity)
            }
        }
        .onAppear {
            withAnimation(.spring(response: 0.8, dampingFraction: 0.6)) {
                scale = 1
                opacity = 1
            }
            DispatchQueue.main.asyncAfter(deadline: .now() + 2.5) {
                navigationManager.navigate(to: .onboarding)
            }
        }
    }
}

// MARK: - World Selection
struct WorldSelectionView: View {
    @EnvironmentObject var worldManager: WorldManager
    @EnvironmentObject var navigationManager: NavigationManager
    var body: some View {
        ZStack {
            worldManager.currentWorld.backgroundColor.ignoresSafeArea()
            
            VStack(spacing: 32) {
                Text("Choose Your World")
                    .font(.title).fontWeight(.bold)
                    .foregroundColor(.white)
                
                LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 16) {
                    ForEach(WorldManager.World.allCases, id: \.self) { world in
                        WorldCard(
                            world: world,
                            isSelected: worldManager.currentWorld == world,
                            action: { worldManager.switchWorld(to: world) }
                        )
                    }
                }
                .padding()
                
                Button {
                    navigationManager.navigate(to: .home)
                } label: {
                    Text("Continue")
                        .fontWeight(.bold)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(worldManager.currentWorld.primaryColor)
                        .foregroundColor(.white)
                        .cornerRadius(12)
                }
                .padding(.horizontal, 24)
            }
            .padding(.top, 60)
        }
    }
}

struct WorldCard: View {
    let world: WorldManager.World
    let isSelected: Bool
    let action: () -> Void
    
    var body: some View {
        Button(action: action) {
            VStack(spacing: 12) {
                Image(systemName: world.icon)
                    .font(.system(size: 40))
                    .foregroundColor(world.primaryColor)
                
                Text(world.displayName)
                    .font(.headline)
                    .foregroundColor(.white)
            }
            .frame(maxWidth: .infinity)
            .padding(.vertical, 24)
            .background(isSelected ? world.primaryColor.opacity(0.2) : Color.gray.opacity(0.1))
            .overlay(
                RoundedRectangle(cornerRadius: 16)
                    .stroke(isSelected ? world.primaryColor : Color.clear, lineWidth: 3)
            )
            .cornerRadius(16)
        }
    }
}

// MARK: - Color Extension
extension Color {
    init(hex: String) {
        let hex = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var int: UInt64 = 0
        Scanner(string: hex).scanHexInt64(&int)
        let r = Double((int >> 16) & 0xFF) / 255
        let g = Double((int >> 8) & 0xFF) / 255
        let b = Double(int & 0xFF) / 255
        self.init(.sRGB, red: r, green: g, blue: b)
    }
}