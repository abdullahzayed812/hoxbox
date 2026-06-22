import SwiftUI

struct StoreView: View {
    @StateObject var coinService = CoinService.shared
    
    var items: [StoreItem] = [
        StoreItem(id: "1", name: "Sparkle", emoji: "✨", price: 100, rarity: "common"),
        StoreItem(id: "2", name: "Rainbow", emoji: "🌈", price: 250, rarity: "rare"),
        StoreItem(id: "3", name: "Fire", emoji: "🔥", price: 500, rarity: "epic"),
        StoreItem(id: "4", name: "Crown", emoji: "👑", price: 1000, rarity: "legendary"),
    ]
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 0) {
                HStack {
                    VStack(alignment: .leading) {
                        Text("Your Coins").font(.caption).foregroundColor(.gray)
                        Text("\(coinService.balance)").font(.title).fontWeight(.bold).foregroundColor(.yellow)
                    }
                    Spacer()
                    Button(action: { coinService.claimDailyBonus() }) {
                        HStack { Image(systemName: "plus.circle.fill"); Text("Earn More") }
                            .padding(.horizontal, 12).padding(.vertical, 8).background(Color.red).foregroundColor(.white).cornerRadius(20)
                    }
                }
                .padding().background(Color.gray.opacity(0.1))
                
                ScrollView {
                    LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                        ForEach(items) { item in
                            VStack(spacing: 8) {
                                Text(item.emoji).font(.title)
                                Text(item.name).font(.caption).foregroundColor(.white)
                                Text("\(item.price)").font(.caption).foregroundColor(.gray)
                                Button(action: { _ = coinService.spend(amount: item.price) }) {
                                    Text(coinService.balance >= item.price ? "Buy" : "Need more").padding(.horizontal, 12).padding(.vertical, 4).background(coinService.balance >= item.price ? Color.red : Color.gray).foregroundColor(.white).cornerRadius(10)
                                }
                            }
                            .padding(8).background(Color.gray.opacity(0.1)).cornerRadius(12)
                        }
                    }
                    .padding()
                }
            }
        }
        .navigationTitle("Store")
    }
}
