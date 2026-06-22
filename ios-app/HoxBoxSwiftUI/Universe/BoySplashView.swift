import SwiftUI

struct BoySplashView: View {
    @State private var scale: CGFloat = 1.0
    @State private var glowOpacity: Double = 0.5
    
    var body: some View {
        ZStack {
            LinearGradient(
                colors: [BoyUniverseColors.background, BoyUniverseColors.surface, BoyUniverseColors.primary.opacity(0.8)],
                startPoint: .top,
                endPoint: .bottom
            )
            .ignoresSafeArea()
            
            VStack(spacing: 30) {
                // Mascot with glow
                ZStack {
                    Circle()
                        .fill(BoyUniverseColors.glow)
                        .frame(width: 160, height: 160)
                        .opacity(glowOpacity)
                    
                    Text("⚡🦸")
                        .font(.system(size: 80))
                        .scaleEffect(scale)
                }
                
                Text("HOXBOX")
                    .font(.system(size: 42, weight: .heavy))
                    .foregroundColor(BoyUniverseColors.secondary)
                    .shadow(color: BoyUniverseColors.glow, radius: 10)
                
                Text("Cyber Hero Awakening")
                    .font(.system(size: 18, weight: .bold))
                    .foregroundColor(BoyUniverseColors.accent)
                
                Text("بطل سيبراني")
                    .font(.system(size: 14))
                    .foregroundColor(BoyUniverseColors.textSecondary)
                
                // Loading dots
                HStack(spacing: 10) {
                    ForEach(0..<3, id: \.self) { i in
                        Circle()
                            .fill(BoyUniverseColors.secondary)
                            .frame(width: 12, height: 12)
                            .opacity(0.3)
                    }
                }
                .padding(.top, 40)
            }
        }
        .onAppear {
            withAnimation(.easeInOut(duration: 0.8).repeatForever(autoreverses: true)) {
                scale = 1.15
            }
            withAnimation(.easeInOut(duration: 1.5).repeatForever(autoreverses: true)) {
                glowOpacity = 1.0
            }
        }
    }
}

#Preview {
    BoySplashView()
}