import SwiftUI

struct WalletView: View {
    @StateObject var coinService = CoinService.shared
    
    var body: some View {
        ZStack {
            LinearGradient(colors: [Color.black, Color(red: 0.07, green: 0.05, blue: 0.12)], startPoint: .topLeading, endPoint: .bottomTrailing)
                .ignoresSafeArea()
            
            ScrollView {
                VStack(spacing: 24) {
                    // Balance Card
                    CinematicCard(accent: .yellow) {
                        RoundedRectangle(cornerRadius: 20)
                            .fill(Color.yellow.opacity(0.2))
                            .frame(height: 180)
                        
                        VStack(spacing: 16) {
                            Image(systemName: "bitcoinsign.circle.fill")
                                .font(.system(size: 50))
                                .foregroundColor(.yellow)
                            
                            Text("Your Balance")
                                .foregroundColor(.gray)
                            
                            Text("\(coinService.balance)")
                                .font(.system(size: 48, weight: .black))
                                .foregroundColor(.yellow)
                            
                            Text("Entertainment Coins")
                                .foregroundColor(.gray)
                        }
                    }
                    .padding(.horizontal)
                    
                    // Earn More Section
                    CinematicCard(accent: .yellow) {
                        Text("Earn More Coins")
                            .font(.headline)
                            .foregroundColor(.white)
                        
                        Button(action: { coinService.claimDailyBonus() }) {
                            HStack {
                                Image(systemName: "gift.fill")
                                    .font(.title2)
                                VStack(alignment: .leading) {
                                    Text("Daily Bonus")
                                        .fontWeight(.bold)
                                    Text("Claim 50 free coins")
                                        .font(.caption)
                                }
                                Spacer()
                                Image(systemName: "chevron.right")
                            }
                            .padding()
                            .background(Color.gray.opacity(0.1))
                            .cornerRadius(12)
                        }
                        .foregroundColor(.white)
                        
                        Button(action: {}) {
                            HStack {
                                Image(systemName: "play.rectangle.fill")
                                    .font(.title2)
                                VStack(alignment: .leading) {
                                    Text("Watch & Earn")
                                        .fontWeight(.bold)
                                    Text("10 coins per minute")
                                        .font(.caption)
                                }
                                Spacer()
                                Image(systemName: "chevron.right")
                            }
                            .padding()
                            .background(Color.gray.opacity(0.1))
                            .cornerRadius(12)
                        }
                        .foregroundColor(.white)
                    }
                    .padding(.horizontal)
                    
                    // Recent Activity
                    CinematicCard(accent: .yellow) {
                        Text("Recent Activity")
                            .font(.headline)
                            .foregroundColor(.white)
                        
                        ForEach(0..<5, id: \.self) { _ in
                            TransactionRow()
                        }
                    }
                    .padding(.horizontal)
                }
                .padding(.vertical)
            }
        }
        .navigationTitle("Wallet")
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct TransactionRow: View {
    var body: some View {
        HStack {
            Image(systemName: "arrow.down.circle.fill")
                .foregroundColor(.green)
            
            VStack(alignment: .leading) {
                Text("Earned from watching")
                    .font(.subheadline)
                Text("2 hours ago")
                    .font(.caption)
                    .foregroundColor(.gray)
            }
            
            Spacer()
            
            Text("+20")
                .foregroundColor(.green)
        }
        .padding()
        .background(Color.gray.opacity(0.1))
        .cornerRadius(12)
    }
}

struct DailyRewardsView: View {
    @StateObject var coinService = CoinService.shared
    @State private var day = 1
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 32) {
                Text("Daily Rewards")
                    .font(.title).fontWeight(.bold)
                    .foregroundColor(.white)
                
                // Calendar
                HStack(spacing: 12) {
                    ForEach(1...7, id: \.self) { d in
                        DayCard(day: d, isClaimed: d < day, isToday: d == day)
                    }
                }
                
                Spacer()
                
                Button(action: { coinService.claimDailyBonus() }) {
                    Text("Claim Today's Reward")
                        .fontWeight(.bold)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.yellow)
                        .foregroundColor(.black)
                        .cornerRadius(12)
                }
                .disabled(day > 7)
            }
            .padding(24)
        }
        .navigationTitle("Daily Rewards")
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct DayCard: View {
    let day: Int
    let isClaimed: Bool
    let isToday: Bool
    
    var body: some View {
        VStack(spacing: 8) {
            ZStack {
                Circle()
                    .fill(isClaimed ? Color.green : (isToday ? Color.yellow : Color.gray.opacity(0.3)))
                    .frame(width: 50, height: 50)
                
                if isClaimed {
                    Image(systemName: "checkmark")
                        .foregroundColor(.white)
                } else {
                    Text("\(day * 10)")
                        .font(.caption).fontWeight(.bold)
                        .foregroundColor(isToday ? .black : .gray)
                }
            }
            
            Text("Day \(day)")
                .font(.caption2)
                .foregroundColor(.gray)
        }
    }
}

struct AchievementsView: View {
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            ScrollView {
                VStack(spacing: 16) {
                    ForEach(0..<8, id: \.self) { _ in
                        AchievementRow()
                    }
                }
                .padding()
            }
        }
        .navigationTitle("Achievements")
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct AchievementRow: View {
    var body: some View {
        HStack(spacing: 16) {
            ZStack {
                Circle()
                    .fill(Color.yellow.opacity(0.2))
                    .frame(width: 60, height: 60)
                
                Text("🏆")
                    .font(.title)
            }
            
            VStack(alignment: .leading, spacing: 4) {
                Text("First Watch")
                    .font(.headline)
                    .foregroundColor(.white)
                Text("Watch your first episode")
                    .font(.caption)
                    .foregroundColor(.gray)
                ProgressView(value: 0.6)
                    .accentColor(.yellow)
            }
            
            Spacer()
            
            Text("60%")
                .foregroundColor(.yellow)
        }
        .padding()
        .background(Color.gray.opacity(0.1))
        .cornerRadius(12)
    }
}
