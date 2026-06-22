import SwiftUI

struct SplashScreen: View {
    @State private var isAnimating = false
    @State private var scale: CGFloat = 0.8
    @State private var opacity: Double = 0
    @EnvironmentObject var themeManager: ThemeManager
    
    var body: some View {
        ZStack {
            themeManager.currentTheme.backgroundColor.ignoresSafeArea()
            
            ForEach(0..<3, id: \.self) { index in
                Circle()
                    .fill(themeManager.currentTheme.accentColor.opacity(0.1))
                    .frame(width: CGFloat(200 + index * 100), height: CGFloat(200 + index * 100))
                    .scaleEffect(isAnimating ? 1.2 : 0.8)
                    .opacity(isAnimating ? 0 : 0.5)
                    .animation(
                        Animation.easeInOut(duration: 3).repeatForever(autoreverses: true).delay(Double(index) * 0.3),
                        value: isAnimating
                    )
            }
            
            VStack(spacing: 24) {
                Image(systemName: "play.tv.fill")
                    .font(.system(size: 80))
                    .foregroundColor(themeManager.currentTheme.accentColor)
                    .scaleEffect(scale)
                    .opacity(opacity)
                
                Text("HOXBOX")
                    .font(.system(size: 36, weight: .black))
                    .foregroundColor(.white)
                    .opacity(opacity)
                
                ProgressView()
                    .progressViewStyle(CircularProgressViewStyle(tint: themeManager.currentTheme.accentColor))
                    .scaleEffect(1.2)
                    .opacity(opacity)
                    .padding(.top, 20)
            }
        }
        .onAppear {
            withAnimation(.easeOut(duration: 0.8)) {
                scale = 1.0
                opacity = 1.0
            }
            isAnimating = true
        }
    }
}

struct WorldSelectionView: View {
    @EnvironmentObject var themeManager: ThemeManager
    @EnvironmentObject var userService: UserService
    @State private var selectedWorld: WorldType = .classic
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 32) {
                Text("Choose Your World")
                    .font(.title).fontWeight(.bold)
                    .foregroundColor(.white)
                
                Text("Select a theme that matches your style")
                    .foregroundColor(.gray)
                
                LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 16) {
                    ForEach(WorldType.allCases, id: \.self) { world in
                        WorldCard(
                            world: world,
                            isSelected: selectedWorld == world,
                            onSelect: {
                                withAnimation(.spring()) {
                                    selectedWorld = world
                                }
                            }
                        )
                    }
                }
                .padding(.horizontal)
                
                Spacer()
                
                Button(action: selectWorld) {
                    Text("Continue")
                        .fontWeight(.bold)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color(hex: selectedWorld.primaryColor))
                        .foregroundColor(.white)
                        .cornerRadius(12)
                }
                .padding(.horizontal)
            }
            .padding(.top, 60)
        }
    }
    
    func selectWorld() {
        userService.switchWorld(selectedWorld)
        themeManager.switchWorld(selectedWorld)
        userService.guestLogin()
    }
}

struct WorldCard: View {
    let world: WorldType
    let isSelected: Bool
    let onSelect: () -> Void
    
    var body: some View {
        Button(action: onSelect) {
            VStack(spacing: 16) {
                ZStack {
                    Circle()
                        .fill(Color(hex: world.primaryColor).opacity(0.2))
                        .frame(width: 80, height: 80)
                    
                    Image(systemName: world.icon)
                        .font(.system(size: 40))
                        .foregroundColor(Color(hex: world.primaryColor))
                }
                
                Text(world.displayName)
                    .font(.headline)
                    .foregroundColor(.white)
            }
            .frame(maxWidth: .infinity)
            .padding(.vertical, 24)
            .background(isSelected ? Color(hex: world.primaryColor).opacity(0.2) : Color.gray.opacity(0.1))
            .overlay(
                RoundedRectangle(cornerRadius: 16)
                    .stroke(isSelected ? Color(hex: world.primaryColor) : Color.clear, lineWidth: 3)
            )
            .cornerRadius(16)
        }
    }
}