import SwiftUI

// MARK: - Guest Mode Manager
@MainActor
public class GuestModeManager: ObservableObject {
    public static let shared = GuestModeManager()
    
    @Published public var isGuest: Bool = true
    @Published public var guestId: String
    @Published public var guestWatchHistory: [String] = []
    @Published public var guestFavorites: [String] = []
    @Published public var guestCoins: Int = 100
    @Published public var maxFreeWatches: Int = 5
    @Published public var watchesUsed: Int = 0
    
    private let userDefaultsKey = "hoxbox_guest_data"
    
    private init() {
        self.guestId = UserDefaults.standard.string(forKey: "hoxbox_guest_id") ?? UUID().uuidString
        loadGuestData()
    }
    
    private func loadGuestData() {
        if let data = UserDefaults.standard.data(forKey: userDefaultsKey),
           let decoded = try? JSONDecoder().decode(GuestData.self, from: data) {
            self.guestWatchHistory = decoded.watchHistory
            self.guestFavorites = decoded.favorites
            self.watchesUsed = decoded.watchesUsed
        }
        if UserDefaults.standard.string(forKey: "hoxbox_guest_id") == nil {
            UserDefaults.standard.set(guestId, forKey: "hoxbox_guest_id")
        }
    }
    
    public func saveGuestData() {
        let data = GuestData(watchHistory: guestWatchHistory, favorites: guestFavorites, watchesUsed: watchesUsed)
        if let encoded = try? JSONEncoder().encode(data) {
            UserDefaults.standard.set(encoded, forKey: userDefaultsKey)
        }
    }
    
    public func canWatch(forFree: Bool = true) -> Bool {
        forFree ? watchesUsed < maxFreeWatches : true
    }
    
    public func recordWatch(episodeId: String) {
        if !guestWatchHistory.contains(episodeId) { guestWatchHistory.append(episodeId) }
        watchesUsed += 1
        saveGuestData()
    }
    
    public func addToFavorites(dramaId: String) {
        if !guestFavorites.contains(dramaId) { guestFavorites.append(dramaId); saveGuestData() }
    }
    
    public func removeFromFavorites(dramaId: String) {
        guestFavorites.removeAll { $0 == dramaId }
        saveGuestData()
    }
    
    public func logout() {
        isGuest = true
        guestId = UUID().uuidString
        guestWatchHistory = []
        guestFavorites = []
        watchesUsed = 0
        saveGuestData()
    }
    
    public var remainingFreeWatches: Int { max(0, maxFreeWatches - watchesUsed) }
    public var needsUpgrade: Bool { watchesUsed >= maxFreeWatches }
}

struct GuestData: Codable {
    var watchHistory: [String]
    var favorites: [String]
    var watchesUsed: Int
}

// MARK: - Guest Mode Banner
public struct GuestModeBanner: View {
    @ObservedObject private var guestManager = GuestModeManager.shared
    public var body: some View {
        if guestManager.isGuest {
            HStack(spacing: 12) {
                Image(systemName: "person.fill.questionmark").foregroundColor(.orange)
                VStack(alignment: .leading, spacing: 2) {
                    Text("وضع الزائر").font(.caption.bold())
                    Text("\(guestManager.remainingFreeWatches) مشاهدة مجانية متبقية").font(.caption2).foregroundColor(.secondary)
                }
                Spacer()
                Button("تسجيل") {} .font(.caption.bold()).foregroundColor(.white).padding(.horizontal, 12).padding(.vertical, 6).background(Color.purple).cornerRadius(16)
            }
            .padding().background(Color.yellow.opacity(0.1)).cornerRadius(12)
        }
    }
}

// MARK: - Unlock Episode View
public struct UnlockEpisodeView: View {
    let episodeId: String
    let requiredCoins: Int
    @ObservedObject private var guestManager = GuestModeManager.shared
    public var body: some View {
        VStack(spacing: 20) {
            Image(systemName: "lock.fill").font(.system(size: 60)).foregroundColor(.purple)
            Text("فتح الحلقة").font(.title2.bold())
            Text("تحتاج \(requiredCoins) عملة للفتح").foregroundColor(.secondary)
            if guestManager.isGuest { Text("لديك \(guestManager.guestCoins) عملة").foregroundColor(.green) }
            HStack(spacing: 16) {
                Button("شراء عملات") {} .font(.headline).foregroundColor(.white).frame(maxWidth: .infinity).padding().background(Color.orange).cornerRadius(12)
                Button("مشاهدة مجانية") {
                    if guestManager.canWatch() { guestManager.recordWatch(episodeId: episodeId) }
                }.font(.headline).foregroundColor(.white).frame(maxWidth: .infinity).padding().background(guestManager.canWatch() ? Color.purple : Color.gray).cornerRadius(12).disabled(!guestManager.canWatch())
            }
        }
        .padding(30).background(Color(UIColor.systemBackground)).cornerRadius(20).shadow(radius: 20)
    }
}