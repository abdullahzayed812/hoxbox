import SwiftUI

struct MissionsView: View {
    @StateObject var coinService = CoinService.shared
    
    var missions = [
        Mission(id: "1", title: "Watch 1 Episode", description: "Watch any episode", coins: 20, progress: 0.5, isCompleted: false),
        Mission(id: "2", title: "Complete 5 Episodes", description: "Watch 5 full episodes", coins: 100, progress: 0.2, isCompleted: false),
        Mission(id: "3", title: "Daily Login", description: "Login today", coins: 10, progress: 1.0, isCompleted: true),
        Mission(id: "4", title: "Share App", description: "Share with a friend", coins: 50, progress: 0, isCompleted: false),
        Mission(id: "5", title: "Watch 1 Hour", description: "Watch content for 1 hour", coins: 200, progress: 0.3, isCompleted: false),
    ]
    
    var body: some View {
        ZStack {
            LinearGradient(colors: [Color.black, Color(red: 0.05, green: 0.03, blue: 0.12)], startPoint: .topLeading, endPoint: .bottomTrailing)
                .ignoresSafeArea()
            
            ScrollView {
                VStack(spacing: 16) {
                    // Header
                    CinematicCard(accent: .yellow) {
                        HStack {
                            Text("Missions")
                                .font(.title).fontWeight(.bold)
                                .foregroundColor(.white)
                            Spacer()
                            HStack {
                                Image(systemName: "bitcoinsign.circle.fill")
                                    .foregroundColor(.yellow)
                                Text("\(coinService.balance)")
                                    .fontWeight(.bold)
                                    .foregroundColor(.yellow)
                            }
                        }
                    }
                    .padding(.horizontal)
                    
                    // Active Missions
                    VStack(alignment: .leading, spacing: 12) {
                        Text("Active Missions")
                            .font(.headline)
                            .foregroundColor(.white)
                            .padding(.horizontal)
                        
                        ForEach(missions.filter { !$0.isCompleted }) { mission in
                            MissionCard(mission: mission)
                        }
                    }
                    .padding(.horizontal)
                    
                    // Completed Missions
                    VStack(alignment: .leading, spacing: 12) {
                        Text("Completed")
                            .font(.headline)
                            .foregroundColor(.white)
                            .padding(.horizontal)
                            .padding(.top)
                        
                        ForEach(missions.filter { $0.isCompleted }) { mission in
                            MissionCard(mission: mission)
                        }
                    }
                }
                .padding(.vertical)
            }
        }
        .navigationTitle("Missions")
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct Mission: Identifiable {
    let id: String
    let title: String
    let description: String
    let coins: Int
    let progress: Double
    let isCompleted: Bool
}

struct MissionCard: View {
    let mission: Mission
    
    var body: some View {
        VStack(spacing: 12) {
            HStack {
                VStack(alignment: .leading, spacing: 4) {
                    Text(mission.title)
                        .font(.headline)
                        .foregroundColor(.white)
                    Text(mission.description)
                        .font(.caption)
                        .foregroundColor(.gray)
                }
                
                Spacer()
                
                HStack(spacing: 4) {
                    Image(systemName: "bitcoinsign.circle.fill")
                        .foregroundColor(.yellow)
                    Text("+\(mission.coins)")
                        .fontWeight(.bold)
                        .foregroundColor(.yellow)
                }
            }
            
            ProgressView(value: mission.progress)
                .progressViewStyle(LinearProgressViewStyle(tint: mission.isCompleted ? .green : .red))
            
            HStack {
                Text("\(Int(mission.progress * 100))%")
                    .font(.caption)
                    .foregroundColor(.gray)
                Spacer()
                if mission.isCompleted {
                    Label("Completed", systemImage: "checkmark.circle.fill")
                        .font(.caption)
                        .foregroundColor(.green)
                } else {
                    Text("In Progress")
                        .font(.caption)
                        .foregroundColor(.gray)
                }
            }
        }
        .padding()
        .background(Color.gray.opacity(0.1))
        .cornerRadius(12)
        .padding(.horizontal)
    }
}