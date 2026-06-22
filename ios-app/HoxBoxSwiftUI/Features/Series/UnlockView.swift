/**
 * HOXBOX - Unlock View (Premium Content)
 * iOS SwiftUI Implementation
 */

import SwiftUI

struct UnlockView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var isUnlocking = false
    
    let seriesId: String
    let seriesTitle: String
    let episodeNumber: Int
    let price: Int
    let userCoins: Int
    
    var body: some View {
        ZStack {
            LinearGradient(colors: [Color.black, Color(red: 0.08, green: 0.04, blue: 0.14)], startPoint: .topLeading, endPoint: .bottomTrailing)
                .ignoresSafeArea()
            
            VStack(spacing: 0) {
                // Header
                HStack {
                    Button(action: { dismiss() }) {
                        Image(systemName: "xmark")
                            .font(.title2)
                            .foregroundColor(.white)
                    }
                    
                    Spacer()
                    
                    Text("Unlock Episode")
                        .font(.headline)
                        .foregroundColor(.white)
                    
                    Spacer()
                    
                    Color.clear.frame(width: 30)
                }
                .padding()
                
                Spacer()
                
                // Lock Icon
                ZStack {
                    Circle()
                        .fill(Color.blue.opacity(0.2))
                        .frame(width: 120, height: 120)
                    
                    Text("🔒")
                        .font(.system(size: 60))
                }
                .padding(.bottom, 24)
                
                // Title
                Text("Premium Content")
                    .font(.title)
                    .fontWeight(.bold)
                    .foregroundColor(.white)
                    .padding(.bottom, 8)
                
                Text("Unlock Episode \(episodeNumber) of this series")
                    .font(.subheadline)
                    .foregroundColor(.gray)
                    .padding(.bottom, 32)
                
                // Series Card
                CinematicCard(accent: .yellow) {
                    VStack(spacing: 8) {
                        Text(seriesTitle)
                            .font(.headline)
                            .foregroundColor(.white)
                        
                        Text("Episode \(episodeNumber)")
                            .font(.subheadline)
                            .foregroundColor(.gray)
                    }
                }
                .padding(.horizontal)
                .padding(.bottom, 24)
                
                // Price
                VStack(spacing: 8) {
                    Text("Unlock Price")
                        .font(.subheadline)
                        .foregroundColor(.gray)
                    
                    HStack(spacing: 8) {
                        Text("💰")
                            .font(.title)
                        Text("\(price)")
                            .font(.system(size: 40, weight: .bold))
                            .foregroundColor(.yellow)
                    }
                }
                .padding(.bottom, 16)
                
                // Balance
                VStack(spacing: 4) {
                    Text("Your Balance")
                        .font(.subheadline)
                        .foregroundColor(.gray)
                    
                    Text("💰 \(userCoins)")
                        .font(.title2)
                        .fontWeight(.semibold)
                        .foregroundColor(userCoins >= price ? .green : .red)
                }
                .padding(.bottom, 24)
                
                Spacer()
                
                // Actions
                VStack(spacing: 12) {
                    Button(action: handleUnlock) {
                        HStack {
                            if isUnlocking {
                                ProgressView()
                                    .progressViewStyle(CircularProgressViewStyle(tint: .white))
                            } else {
                                Text(userCoins >= price ? "Unlock for \(price) Coins" : "Not Enough Coins")
                                    .fontWeight(.bold)
                            }
                        }
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(userCoins >= price ? Color.blue : Color.gray)
                        .foregroundColor(.white)
                        .cornerRadius(12)
                    }
                    .disabled(isUnlocking || userCoins < price)
                    
                    Button(action: { dismiss() }) {
                        Text("Maybe Later")
                            .fontWeight(.semibold)
                            .frame(maxWidth: .infinity)
                            .padding()
                            .background(Color.clear)
                            .foregroundColor(.blue)
                            .overlay(
                                RoundedRectangle(cornerRadius: 12)
                                    .stroke(Color.blue, lineWidth: 2)
                            )
                    }
                }
                .padding(.horizontal)
                .padding(.bottom, 40)
            }
        }
    }
    
    private func handleUnlock() {
        isUnlocking = true
        // Simulate API call
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) {
            isUnlocking = false
            dismiss()
        }
    }
}

#Preview {
    UnlockView(
        seriesId: "1",
        seriesTitle: "Solo Leveling",
        episodeNumber: 5,
        price: 100,
        userCoins: 250
    )
}