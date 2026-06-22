import SwiftUI

struct WatchAdView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var progress: Double = 0
    @State private var canSkip = false
    
    var body: some View {
        ZStack {
            Color.black.opacity(0.95).ignoresSafeArea()
            
            VStack(spacing: 32) {
                Spacer()
                
                Image(systemName: "play.rectangle.fill")
                    .font(.system(size: 80))
                    .foregroundColor(.white)
                
                Text("Watch a Short Ad")
                    .font(.title).fontWeight(.bold)
                    .foregroundColor(.white)
                
                Text("This ad will help support free content")
                    .foregroundColor(.gray)
                
                // Progress
                VStack(spacing: 8) {
                    ProgressView(value: progress)
                        .progressViewStyle(LinearProgressViewStyle(tint: .red))
                        .frame(width: 200)
                    
                    Text("\(Int((1 - progress) * 5)) seconds remaining...")
                        .font(.caption)
                        .foregroundColor(.gray)
                }
                
                Spacer()
                
                if canSkip {
                    Button(action: { dismiss() }) {
                        Text("Skip")
                            .fontWeight(.bold)
                            .frame(maxWidth: .infinity)
                            .padding()
                            .background(Color.gray)
                            .foregroundColor(.white)
                            .cornerRadius(12)
                    }
                    .padding(.horizontal)
                }
            }
            .padding(24)
        }
        .onAppear {
            withAnimation(.linear(duration: 5)) {
                progress = 1.0
            }
            DispatchQueue.main.asyncAfter(deadline: .now() + 3) {
                canSkip = true
            }
        }
    }
}

struct UnlockConfirmationView: View {
    @Environment(\.dismiss) private var dismiss
    let itemName: String
    let requiredCoins: Int
    @StateObject var coinService = CoinService.shared
    
    var body: some View {
        ZStack {
            Color.black.opacity(0.95).ignoresSafeArea()
            
            VStack(spacing: 32) {
                Spacer()
                
                Image(systemName: "gift.fill")
                    .font(.system(size: 80))
                    .foregroundColor(.yellow)
                
                Text("Unlock \(itemName)?")
                    .font(.title).fontWeight(.bold)
                    .foregroundColor(.white)
                
                HStack {
                    Image(systemName: "bitcoinsign.circle.fill")
                        .font(.title)
                        .foregroundColor(.yellow)
                    Text("\(requiredCoins) Coins")
                        .font(.title2).fontWeight(.bold)
                        .foregroundColor(.yellow)
                }
                
                Text("Your balance: \(coinService.balance) coins")
                    .foregroundColor(.gray)
                
                Spacer()
                
                Button(action: purchase) {
                    Text("Confirm Purchase")
                        .fontWeight(.bold)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(coinService.balance >= requiredCoins ? Color.yellow : Color.gray)
                        .foregroundColor(.black)
                        .cornerRadius(12)
                }
                .disabled(coinService.balance < requiredCoins)
                .padding(.horizontal)
                
                Button(action: { dismiss() }) {
                    Text("Cancel")
                        .foregroundColor(.gray)
                }
            }
            .padding(24)
        }
    }
    
    func purchase() {
        if coinService.spend(amount: requiredCoins) {
            dismiss()
        }
    }
}