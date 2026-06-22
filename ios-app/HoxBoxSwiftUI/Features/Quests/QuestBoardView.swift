/**
 * HOXBOX - Quest Board View
 * iOS SwiftUI Implementation
 */

import SwiftUI

// MARK: - Models
struct Quest: Identifiable, Codable {
    let id: String
    let type: QuestType
    let title: String
    let description: String
    var progress: Int
    let target: Int
    let reward: QuestReward
    var isCompleted: Bool
    var isClaimed: Bool
    var expiresAt: String?
    let icon: String
    
    var progressPercentage: Double {
        min(Double(progress) / Double(target) * 100, 100)
    }
}

enum QuestType: String, Codable, CaseIterable {
    case daily = "daily"
    case story = "story"
    case achievement = "achievement"
    
    var displayName: String {
        switch self {
        case .daily: return "📅 Daily"
        case .story: return "📖 Story"
        case .achievement: return "🏆 Achievements"
        }
    }
}

struct QuestReward: Codable {
    let type: String
    let amount: Int
    let icon: String
}

struct QuestResponse: Codable {
    let success: Bool
    let data: [Quest]?
    let error: String?
}

struct ClaimResponse: Codable {
    let success: Bool
    let data: ClaimData?
    let error: String?
}

struct ClaimData: Codable {
    let claimed: Bool
    let reward: QuestReward?
}

// MARK: - ViewModel
@MainActor
class QuestBoardViewModel: ObservableObject {
    @Published var quests: [Quest] = []
    @Published var selectedTab: QuestType = .daily
    @Published var isLoading = false
    @Published var claimingId: String?
    @Published var errorMessage: String?
    
    private let apiUrl = "http://localhost:5000/api/v1"
    
    var filteredQuests: [Quest] {
        quests.filter { $0.type == selectedTab }
    }
    
    var completedCount: Int {
        filteredQuests.filter { $0.isCompleted && !$0.isClaimed }.count
    }
    
    func loadQuests() async {
        isLoading = true
        errorMessage = nil
        
        // Mock data for development
        quests = Self.mockQuests
        isLoading = false
    }
    
    func claimReward(quest: Quest) async {
        claimingId = quest.id
        
        // Simulate API call
        try? await Task.sleep(nanoseconds: 1_000_000_000)
        
        if let index = quests.firstIndex(where: { $0.id == quest.id }) {
            quests[index].isClaimed = true
        }
        
        claimingId = nil
    }
    
    // MARK: - Mock Data
    static let mockQuests: [Quest] = [
        Quest(id: "daily_watch_1", type: .daily, title: "Watch & Earn", description: "Watch 1 episode to earn bonus coins", progress: 0, target: 1, reward: QuestReward(type: "coins", amount: 20, icon: "🪙"), isCompleted: false, isClaimed: false, expiresAt: endOfDay(), icon: "🎬"),
        Quest(id: "daily_login", type: .daily, title: "Daily Login", description: "Login today and claim your bonus", progress: 1, target: 1, reward: QuestReward(type: "coins", amount: 10, icon: "🪙"), isCompleted: true, isClaimed: true, expiresAt: endOfDay(), icon: "📅"),
        Quest(id: "daily_complete", type: .daily, title: "Complete Episode", description: "Finish watching an episode", progress: 0, target: 1, reward: QuestReward(type: "coins", amount: 30, icon: "🪙"), isCompleted: false, isClaimed: false, expiresAt: endOfDay(), icon: "✅"),
        Quest(id: "daily_explore", type: .daily, title: "Explore Series", description: "Visit 3 different series pages", progress: 1, target: 3, reward: QuestReward(type: "coins", amount: 50, icon: "🪙"), isCompleted: false, isClaimed: false, expiresAt: endOfDay(), icon: "🔍"),
        Quest(id: "story_first_steps", type: .story, title: "First Steps", description: "Watch your first episode ever", progress: 1, target: 1, reward: QuestReward(type: "item", amount: 1, icon: "🏅"), isCompleted: true, isClaimed: true, icon: "🎯"),
        Quest(id: "story_binge_starter", type: .story, title: "Binge Starter", description: "Watch 5 episodes in total", progress: 3, target: 5, reward: QuestReward(type: "coins", amount: 100, icon: "🪙"), isCompleted: false, isClaimed: false, icon: "📺"),
        Quest(id: "story_marathon", type: .story, title: "Marathon Runner", description: "Watch 25 episodes", progress: 3, target: 25, reward: QuestReward(type: "item", amount: 1, icon: "🏃"), isCompleted: false, isClaimed: false, icon: "🏆"),
        Quest(id: "ach_coin_collector", type: .achievement, title: "Coin Collector", description: "Earn 500 coins total", progress: 250, target: 500, reward: QuestReward(type: "coins", amount: 100, icon: "🪙"), isCompleted: false, isClaimed: false, icon: "💰"),
        Quest(id: "ach_loyal_fan", type: .achievement, title: "Loyal Fan", description: "Login for 30 days", progress: 7, target: 30, reward: QuestReward(type: "item", amount: 1, icon: "💎"), isCompleted: false, isClaimed: false, icon: "💎"),
        Quest(id: "ach_watched_100", type: .achievement, title: "Century Watcher", description: "Watch 100 episodes", progress: 15, target: 100, reward: QuestReward(type: "item", amount: 1, icon: "👑"), isCompleted: false, isClaimed: false, icon: "🎬"),
    ]
    
    static func endOfDay() -> String {
        let formatter = DateFormatter()
        formatter.dateFormat = "yyyy-MM-dd'T'23:59:59.999Z"
        return formatter.string(from: Date())
    }
}

// MARK: - View
struct QuestBoardView: View {
    @StateObject private var viewModel = QuestBoardViewModel()
    @Environment(\.dismiss) private var dismiss
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 0) {
                // Header
                headerView
                
                // Tabs
                tabView
                
                // Ready Banner
                if viewModel.completedCount > 0 {
                    readyBanner
                }
                
                // Quest List
                if viewModel.isLoading {
                    loadingView
                } else {
                    questList
                }
            }
        }
        .task {
            await viewModel.loadQuests()
        }
    }
    
    // MARK: - Header
    private var headerView: some View {
        HStack {
            Button(action: { dismiss() }) {
                Image(systemName: "chevron.left")
                    .font(.title2)
                    .foregroundColor(.white)
            }
            
            Spacer()
            
            Text("Quest Board")
                .font(.headline)
                .foregroundColor(.white)
            
            Spacer()
            
            if viewModel.selectedTab == .daily {
                Text("🕐 23:59:59")
                    .font(.caption)
                    .foregroundColor(.gray)
            } else {
                Color.clear.frame(width: 50)
            }
        }
        .padding()
        .padding(.top, 8)
    }
    
    // MARK: - Tabs
    private var tabView: some View {
        HStack(spacing: 0) {
            ForEach(QuestType.allCases, id: \.self) { tab in
                Button(action: { viewModel.selectedTab = tab }) {
                    VStack(spacing: 4) {
                        Text(tab.displayName)
                            .font(.subheadline)
                            .fontWeight(viewModel.selectedTab == tab ? .semibold : .regular)
                            .foregroundColor(viewModel.selectedTab == tab ? .white : .gray)
                        
                        Rectangle()
                            .fill(viewModel.selectedTab == tab ? Color.blue : Color.clear)
                            .frame(height: 2)
                    }
                }
                .frame(maxWidth: .infinity)
            }
        }
        .padding(.horizontal)
    }
    
    // MARK: - Ready Banner
    private var readyBanner: some View {
        HStack {
            Text("🎉 \(viewModel.completedCount) quest\(viewModel.completedCount > 1 ? "s" : "") ready to claim!")
                .font(.subheadline)
                .fontWeight(.semibold)
                .foregroundColor(.white)
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 12)
        .background(Color.blue)
        .padding(.horizontal)
        .padding(.top, 12)
    }
    
    // MARK: - Loading
    private var loadingView: some View {
        VStack {
            Spacer()
            ProgressView()
                .progressViewStyle(CircularProgressViewStyle(tint: .blue))
                .scaleEffect(1.5)
            Text("Loading quests...")
                .foregroundColor(.gray)
                .padding(.top)
            Spacer()
        }
    }
    
    // MARK: - Quest List
    private var questList: some View {
        ScrollView {
            LazyVStack(spacing: 12) {
                ForEach(viewModel.filteredQuests) { quest in
                    QuestCardView(
                        quest: quest,
                        isClaiming: viewModel.claimingId == quest.id,
                        onClaim: {
                            Task {
                                await viewModel.claimReward(quest: quest)
                            }
                        }
                    )
                }
            }
            .padding()
            .padding(.bottom, 40)
        }
    }
}

// MARK: - Quest Card
struct QuestCardView: View {
    let quest: Quest
    let isClaiming: Bool
    let onClaim: () -> Void
    
    var body: some View {
        CinematicCard(accent: quest.isCompleted && !quest.isClaimed ? .green : .blue) {
            VStack(spacing: 16) {
                // Header
                HStack(spacing: 12) {
                    ZStack {
                        Circle()
                            .fill(Color.gray.opacity(0.2))
                            .frame(width: 48, height: 48)
                        Text(quest.icon)
                            .font(.title2)
                    }
                    
                    VStack(alignment: .leading, spacing: 4) {
                        Text(quest.title)
                            .font(.subheadline)
                            .fontWeight(.bold)
                            .foregroundColor(.white)
                        Text(quest.description)
                            .font(.caption)
                            .foregroundColor(.gray)
                    }
                    
                    Spacer()
                }
                
                // Progress Bar
                VStack(spacing: 8) {
                    GeometryReader { geometry in
                        ZStack(alignment: .leading) {
                            RoundedRectangle(cornerRadius: 3)
                                .fill(Color.gray.opacity(0.3))
                                .frame(height: 6)
                            RoundedRectangle(cornerRadius: 3)
                                .fill(quest.isCompleted ? Color.green : Color.blue)
                                .frame(width: geometry.size.width * quest.progressPercentage / 100, height: 6)
                        }
                    }
                    .frame(height: 6)
                    HStack {
                        Text("\(quest.progress)/\(quest.target)")
                            .font(.caption2)
                            .foregroundColor(.gray)
                        Spacer()
                    }
                }
                
                // Footer
                HStack {
                    HStack(spacing: 4) {
                        Text(quest.reward.icon)
                            .font(.caption)
                        Text("+\(quest.reward.amount)")
                            .font(.subheadline)
                            .fontWeight(.bold)
                            .foregroundColor(.yellow)
                    }
                    Spacer()
                    if quest.isCompleted && !quest.isClaimed {
                        Button(action: onClaim) {
                            Group {
                                if isClaiming {
                                    ProgressView()
                                        .progressViewStyle(CircularProgressViewStyle(tint: .white))
                                        .scaleEffect(0.8)
                                } else {
                                    Text("CLAIM")
                                        .fontWeight(.bold)
                                }
                            }
                            .frame(width: 80)
                            .padding(.vertical, 8)
                            .background(Color.blue)
                            .foregroundColor(.white)
                            .cornerRadius(8)
                        }
                        .disabled(isClaiming)
                    } else if quest.isClaimed {
                        Text("✓ Claimed")
                            .font(.caption)
                            .fontWeight(.semibold)
                            .foregroundColor(.green)
                            .padding(.horizontal, 12)
                            .padding(.vertical, 6)
                            .background(Color.green.opacity(0.2))
                            .cornerRadius(8)
                    } else {
                        Text("In Progress")
                            .font(.caption)
                            .foregroundColor(.gray)
                    }
                }
            }
        }
    }
}

#Preview {
    QuestBoardView()
}