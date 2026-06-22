/**
 * HOXBOX - Notifications View
 * iOS SwiftUI Implementation
 */

import SwiftUI

// MARK: - Models
struct AppNotification: Identifiable, Codable {
    let id: String
    let type: NotificationType
    let title: String
    let message: String
    var isRead: Bool
    let createdAt: String
    let data: [String: String]?
}

enum NotificationType: String, Codable {
    case system
    case achievement
    case quest
    case coins
    case series
    case promo
    
    var icon: String {
        switch self {
        case .system: return "⚙️"
        case .achievement: return "🏆"
        case .quest: return "📋"
        case .coins: return "💰"
        case .series: return "🎬"
        case .promo: return "🎁"
        }
    }
}

struct NotificationsResponse: Codable {
    let success: Bool
    let data: NotificationsData?
    let error: String?
}

struct NotificationsData: Codable {
    let notifications: [AppNotification]
    let total: Int
    let unreadCount: Int
}

// MARK: - ViewModel
@MainActor
class NotificationsViewModel: ObservableObject {
    @Published var notifications: [AppNotification] = []
    @Published var isLoading = false
    @Published var unreadCount = 0
    
    private let apiUrl = "http://localhost:5000/api/v1"
    
    func loadNotifications() async {
        isLoading = true
        
        // Mock data for development
        notifications = Self.mockNotifications
        unreadCount = notifications.filter { !$0.isRead }.count
        isLoading = false
    }
    
    func markAsRead(notification: AppNotification) async {
        if let index = notifications.firstIndex(where: { $0.id == notification.id }) {
            notifications[index].isRead = true
            unreadCount = notifications.filter { !$0.isRead }.count
        }
    }
    
    func markAllAsRead() async {
        for index in notifications.indices {
            notifications[index].isRead = true
        }
        unreadCount = 0
    }
    
    func deleteNotification(notification: AppNotification) async {
        notifications.removeAll { $0.id == notification.id }
        unreadCount = notifications.filter { !$0.isRead }.count
    }
    
    func formatDate(_ dateString: String) -> String {
        let formatter = ISO8601DateFormatter()
        if let date = formatter.date(from: dateString) {
            let relative = RelativeDateTimeFormatter()
            relative.unitsStyle = .abbreviated
            return relative.localizedString(for: date, relativeTo: Date())
        }
        return dateString
    }
    
    // MARK: - Mock Data
    static let mockNotifications: [AppNotification] = [
        AppNotification(id: "1", type: .achievement, title: "🏆 Achievement Unlocked!", message: "You earned the 'First Watch' achievement!", isRead: false, createdAt: ISO8601DateFormatter().string(from: Date()), data: nil),
        AppNotification(id: "2", type: .coins, title: "💰 Coins Earned!", message: "You earned 20 coins for watching.", isRead: false, createdAt: ISO8601DateFormatter().string(from: Date().addingTimeInterval(-3600)), data: nil),
        AppNotification(id: "3", type: .quest, title: "📋 Quest Complete!", message: "You completed 'Daily Login' quest!", isRead: false, createdAt: ISO8601DateFormatter().string(from: Date().addingTimeInterval(-7200)), data: nil),
        AppNotification(id: "4", type: .series, title: "🎬 New Episode!", message: "New episode of 'Love Story' is now available!", isRead: true, createdAt: ISO8601DateFormatter().string(from: Date().addingTimeInterval(-86400)), data: nil),
        AppNotification(id: "5", type: .promo, title: "🎁 Special Offer!", message: "Get 50% off on all gifts this weekend!", isRead: true, createdAt: ISO8601DateFormatter().string(from: Date().addingTimeInterval(-172800)), data: nil),
        AppNotification(id: "6", type: .system, title: "⚙️ Welcome to HOXBOX!", message: "Thanks for joining! Start watching to earn coins.", isRead: true, createdAt: ISO8601DateFormatter().string(from: Date().addingTimeInterval(-259200)), data: nil),
    ]
}

// MARK: - View
struct NotificationsView: View {
    @StateObject private var viewModel = NotificationsViewModel()
    @Environment(\.dismiss) private var dismiss
    
    var body: some View {
        ZStack {
            LinearGradient(colors: [Color.black, Color(red: 0.05, green: 0.05, blue: 0.1)], startPoint: .topLeading, endPoint: .bottomTrailing)
                .ignoresSafeArea()
            
            VStack(spacing: 0) {
                // Header
                headerView
                
                // Notifications List
                if viewModel.isLoading {
                    loadingView
                } else if viewModel.notifications.isEmpty {
                    emptyStateView
                } else {
                    notificationsList
                }
            }
        }
        .task {
            await viewModel.loadNotifications()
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
            
            Text("Notifications")
                .font(.headline)
                .foregroundColor(.white)
            
            Spacer()
            
            if viewModel.unreadCount > 0 {
                Button(action: {
                    Task { await viewModel.markAllAsRead() }
                }) {
                    Text("Mark All Read")
                        .font(.caption)
                        .foregroundColor(.blue)
                }
            } else {
                Color.clear.frame(width: 80)
            }
        }
        .padding()
        .padding(.top, 8)
    }
    
    // MARK: - Loading
    private var loadingView: some View {
        VStack {
            Spacer()
            ProgressView()
                .progressViewStyle(CircularProgressViewStyle(tint: .blue))
                .scaleEffect(1.5)
            Text("Loading notifications...")
                .foregroundColor(.gray)
                .padding(.top)
            Spacer()
        }
    }
    
    // MARK: - Empty State
    private var emptyStateView: some View {
        VStack(spacing: 16) {
            Spacer()
            Image(systemName: "bell.slash")
                .font(.system(size: 60))
                .foregroundColor(.gray)
            Text("No Notifications")
                .font(.title2)
                .fontWeight(.semibold)
                .foregroundColor(.white)
            Text("You're all caught up!")
                .foregroundColor(.gray)
            Spacer()
        }
    }
    
    // MARK: - Notifications List
    private var notificationsList: some View {
        ScrollView {
            LazyVStack(spacing: 8) {
                ForEach(viewModel.notifications) { notification in
                    NotificationRow(
                        notification: notification,
                        onTap: {
                            Task { await viewModel.markAsRead(notification: notification) }
                        },
                        onDelete: {
                            Task { await viewModel.deleteNotification(notification: notification) }
                        }
                    )
                }
            }
            .padding()
            .padding(.bottom, 40)
        }
    }
}

// MARK: - Notification Row
struct NotificationRow: View {
    let notification: AppNotification
    let onTap: () -> Void
    let onDelete: () -> Void
    
    @State private var offset: CGFloat = 0
    
    var body: some View {
        HStack(spacing: 12) {
            // Icon
            ZStack {
                Circle()
                    .fill(notification.isRead ? Color.gray.opacity(0.2) : Color.blue.opacity(0.3))
                    .frame(width: 50, height: 50)
                
                Text(notification.type.icon)
                    .font(.title2)
            }
            
            // Content
            VStack(alignment: .leading, spacing: 4) {
                HStack {
                    Text(notification.title)
                        .font(.subheadline)
                        .fontWeight(notification.isRead ? .regular : .bold)
                        .foregroundColor(.white)
                        .lineLimit(1)
                    
                    if !notification.isRead {
                        Circle()
                            .fill(Color.blue)
                            .frame(width: 8, height: 8)
                    }
                }
                
                Text(notification.message)
                    .font(.caption)
                    .foregroundColor(.gray)
                    .lineLimit(2)
                
                Text(formatDate(notification.createdAt))
                    .font(.caption2)
                    .foregroundColor(.gray.opacity(0.7))
            }
            
            Spacer()
            
            // Delete Button
            Button(action: onDelete) {
                Image(systemName: "xmark")
                    .font(.caption)
                    .foregroundColor(.gray)
                    .padding(8)
            }
        }
        .padding()
        .background(Color.clear)
        .cornerRadius(12)
        .overlay(
            RoundedRectangle(cornerRadius: 12)
                .stroke(notification.isRead ? Color.clear : Color.blue.opacity(0.3), lineWidth: 1)
        )
        .background(
            RoundedRectangle(cornerRadius: 12)
                .fill(Color.white.opacity(notification.isRead ? 0.04 : 0.08))
        )
        .onTapGesture(perform: onTap)
    }
    
    private func formatDate(_ dateString: String) -> String {
        let formatter = ISO8601DateFormatter()
        if let date = formatter.date(from: dateString) {
            let relative = RelativeDateTimeFormatter()
            relative.unitsStyle = .abbreviated
            return relative.localizedString(for: date, relativeTo: Date())
        }
        return dateString
    }
}

#Preview {
    NotificationsView()
}