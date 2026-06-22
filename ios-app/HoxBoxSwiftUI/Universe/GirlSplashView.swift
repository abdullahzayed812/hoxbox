import SwiftUI

struct GirlSplashView: View {
    @State private var floatOffset: CGFloat = 0
    @State private var pulse: CGFloat = 1.0
    
    var body: some View {
        ZStack {
            LinearGradient(
                colors: [GirlUniverseColors.background, GirlUniverseColors.surface],
                startPoint: .top,
                endPoint: .bottom
            )
            .ignoresSafeArea()
            
            VStack(spacing: 25) {
                // Floating mascot
                ZStack {
                    Circle()
                        .fill(GirlUniverseColors.glow.opacity(0.2))
                        .frame(width: 150, height: 150)
                    
                    Text("🌸👑")
                        .font(.system(size: 75))
                        .scaleEffect(pulse)
                        .offset(y: floatOffset)
                }
                
                Text("HOXBOX")
                    .font(.system(size: 40, weight: .bold))
                    .foregroundColor(GirlUniverseColors.primary)
                
                Text("Magical Kawaii Dreams")
                    .font(.system(size: 18, weight: .semibold))
                    .foregroundColor(GirlUniverseColors.secondary)
                
                Text("أميرة كاواي")
                    .font(.system(size: 14))
                    .foregroundColor(GirlUniverseColors.textSecondary)
                
                // Heart loading
                HStack(spacing: 15) {
                    ForEach(0..<3, id: \.self) { i in
                        Text("💕")
                            .font(.system(size: 22 + CGFloat(i * 2)))
                            .scaleEffect(i == 1 ? pulse : 1.0)
                    }
                }
                .padding(.top, 35)
            }
        }
        .onAppear {
            withAnimation(.easeInOut(duration: 2.0).repeatForever(autoreverses: true)) {
                floatOffset = -10
            }
            withAnimation(.easeInOut(duration: 1.2).repeatForever(autoreverses: true)) {
                pulse = 1.1
            }
        }
    }
}

#Preview {
    GirlSplashView()
}