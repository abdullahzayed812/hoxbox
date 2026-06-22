import SwiftUI

struct FemboySplashView: View {
    @State private var glitch: CGFloat = 0
    @State private var scale: CGFloat = 1.0
    @State private var glowIntensity: Double = 0.5
    
    var body: some View {
        ZStack {
            LinearGradient(
                colors: [FemboyUniverseColors.background, FemboyUniverseColors.surface, FemboyUniverseColors.primary.opacity(0.7)],
                startPoint: .top,
                endPoint: .bottom
            )
            .ignoresSafeArea()
            
            VStack(spacing: 28) {
                // Glitching mascot
                ZStack {
                    Circle()
                        .fill(FemboyUniverseColors.glow.opacity(0.25))
                        .frame(width: 140, height: 140)
                        .blur(radius: 20)
                    
                    Circle()
                        .fill(FemboyUniverseColors.secondary.opacity(0.15))
                        .frame(width: 130, height: 130)
                    
                    Text("😺💜")
                        .font(.system(size: 75))
                        .scaleEffect(scale)
                        .offset(x: glitch)
                }
                
                Text("HOXBOX")
                    .font(.system(size: 40, weight: .bold))
                    .foregroundColor(FemboyUniverseColors.secondary)
                    .shadow(color: FemboyUniverseColors.glow, radius: 8)
                
                Text("Neko Cyber Dreams")
                    .font(.system(size: 18, weight: .bold))
                    .foregroundColor(FemboyUniverseColors.accent)
                
                Text("أمير النيكو")
                    .font(.system(size: 14))
                    .foregroundColor(FemboyUniverseColors.textSecondary)
                
                // Neko loading
                HStack(spacing: 12) {
                    ForEach(0..<3, id: \.self) { _ in
                        Text("😺")
                            .font(.system(size: 24))
                            .padding(8)
                            .background(FemboyUniverseColors.secondary.opacity(glowIntensity), in: Circle())
                    }
                }
                .padding(.top, 35)
            }
        }
        .onAppear {
            withAnimation(.easeInOut(duration: 0.9).repeatForever(autoreverses: true)) {
                scale = 1.08
            }
            withAnimation(.easeInOut(duration: 3.0).repeatForever(autoreverses: true)) {
                glitch = 2
            }
            withAnimation(.easeInOut(duration: 0.5).repeatForever(autoreverses: true)) {
                glowIntensity = 1.0
            }
        }
    }
}

#Preview {
    FemboySplashView()
}