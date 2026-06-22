import SwiftUI

struct StoreView: View {
    @StateObject var coinService = CoinService.shared
    @State private var selectedCategory = "All"
    
    let categories = ["All", "Effects", "Frames", "Badges", "Stickers"]
    
    var items: [StoreItem] = [
        StoreItem(id: "1", name: "Sparkle", emoji: "✨", price: 100, rarity: "common"),
        StoreItem(id: "2", name: "Rainbow", emoji: "🌈", price: 250, rarity: "rare"),
        StoreItem(id: "3", name: "Fire", emoji: "🔥", price: 500, rarity: "epic"),
        StoreItem(id: "4", name: "Crown", emoji: "👑", price: 1000, rarity: "legendary"),
    ]
    
    var filteredItems: [StoreItem] {
        if selectedCategory == "All" {
            return items
        }
        return items.filter { $0.category == selectedCategory.lowercased() }
    }
    
    var body: some View {
        ZStack {
            LinearGradient(colors: [Color.black, Color(red: 0.1, green: 0.05, blue: 0.15)], startPoint: .topLeading, endPoint: .bottomTrailing)
                .ignoresSafeArea()
            
            VStack(spacing: 0) {
                // Balance Header
                CinematicCard(accent: .red) {
                    HStack {
                        VStack(alignment: .leading) {
                            Text("Your Coins")
                                .font(.caption)
                                .foregroundColor(.gray)
                            Text("\(coinService.balance)")
                                .font(.title).fontWeight(.bold)
                                .foregroundColor(.yellow)
                        }
                        
                        Spacer()
                        
                        Button(action: { coinService.claimDailyBonus() }) {
                            HStack {
                                Image(systemName: "plus.circle.fill")
                                Text("Earn More")
                            }
                            .padding(.horizontal, 16)
                            .padding(.vertical, 8)
                            .background(Color.red)
                            .foregroundColor(.white)
                            .cornerRadius(20)
                        }
                    }
                }
                .padding()
                
                // Categories
                CinematicCard(accent: .red) {
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 12) {
                            ForEach(categories, id: \.self) { cat in
                                Button(action: { selectedCategory = cat }) {
                                    Text(cat)
                                        .padding(.horizontal, 16)
                                        .padding(.vertical, 8)
                                        .background(selectedCategory == cat ? Color.red : Color.gray.opacity(0.2))
                                        .foregroundColor(selectedCategory == cat ? .white : .gray)
                                        .cornerRadius(20)
                                }
                            }
                        }
                        .padding(.horizontal)
                    }
                }
                .padding(.vertical, 12)
                
                // Items Grid
                ScrollView {
                    LazyVGrid(columns: [
                        GridItem(.flexible()),
                        GridItem(.flexible()),
                        GridItem(.flexible())
                    ], spacing: 12) {
                        ForEach(filteredItems) { item in
                            StoreItemCard(
                                item: item,
                                canAfford: coinService.balance >= item.price,
                                onPurchase: { _ = coinService.spend(amount: item.price) }
                            )
                        }
                    }
                    .padding()
                }
            }
        }
        .navigationTitle("Store")
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct StoreItemCard: View {
    let item: StoreItem
    let canAfford: Bool
    let onPurchase: () -> Void
    
    var rarityColor: Color {
        switch item.rarity {
        case "rare": return .blue
        case "epic": return .purple
        case "legendary": return .orange
        default: return .gray
        }
    }
    
    var body: some View {
        VStack(spacing: 8) {
            ZStack {
                Circle()
                    .fill(rarityColor.opacity(0.2))
                    .frame(width: 50, height: 50)
                
                Text(item.emoji)
                    .font(.title2)
            }
            
            Text(item.name)
                .font(.caption2)
                .foregroundColor(.white)
                .lineLimit(1)
            
            Text("\(item.price)")
                .font(.caption2)
                .foregroundColor(.gray)
            
            Button(action: onPurchase) {
                Text(canAfford ? "Buy" : "Need more")
                    .font(.caption2).fontWeight(.bold)
                    .padding(.horizontal, 12)
                    .padding(.vertical, 4)
                    .background(canAfford ? Color.red : Color.gray)
                    .foregroundColor(.white)
                    .cornerRadius(10)
            }
            .disabled(!canAfford)
        }
        .padding(8)
        .background(Color.clear)
        .cornerRadius(12)
    }
}

struct StoreItem: Identifiable {
    let id: String
    let name: String
    let emoji: String
    let price: Int
    let rarity: String
    var category: String { "effects" }
}
