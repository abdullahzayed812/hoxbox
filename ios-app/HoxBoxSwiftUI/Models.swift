import Foundation

struct User: Codable, Identifiable {
    let id: String
    var name: String
    var email: String
    var coins: Int
    var world: WorldType
    var watchedHours: Int
    var favorites: Int
}

enum WorldType: String, Codable, CaseIterable {
    case classic, boy, girl, femboy
    
    var displayName: String {
        switch self {
        case .classic: return "Classic"
        case .boy: return "Boy World"
        case .girl: return "Girl World"
        case .femboy: return "Femboy World"
        }
    }
    
    var primaryColor: String {
        switch self {
        case .classic: return "#FF1744"
        case .boy: return "#FFEA00"
        case .girl: return "#FF9ECB"
        case .femboy: return "#E53935"
        }
    }
}

struct Series: Codable, Identifiable {
    let id: String
    let title: String
    let description: String
    let thumbnail: String
    let year: Int
    let rating: Float
    let episodes: Int
    let duration: Int
    let world: WorldType
    var progress: Float
}

struct Episode: Codable, Identifiable {
    let id: String
    let number: Int
    let title: String
    let duration: Int
}

struct StoreItem: Codable, Identifiable {
    let id: String
    let name: String
    let emoji: String
    let price: Int
    let rarity: String
}
