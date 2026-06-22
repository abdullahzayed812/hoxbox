import SwiftUI

struct CompanionShowcaseView: View {
    @EnvironmentObject var userService: UserService
    @EnvironmentObject var themeManager: ThemeManager
    @State private var selectedCompanion: WorldType = .classic
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 32) {
                Text("Your Companions")
                    .font(.title).fontWeight(.bold)
                    .foregroundColor(.white)
                
                Text("Choose your companion to accompany you")
                    .foregroundColor(.gray)
                
                // Companion Cards
                HStack(spacing: 20) {
                    ForEach(WorldType.allCases, id: \.self) { world in
                        CompanionCard(
                            world: world,
                            isSelected: selectedCompanion == world,
                            onSelect: { selectedCompanion = world }
                        )
                    }
                }
                
                // Selected Companion Details
                VStack(spacing: 16) {
                    ZStack {
                        Circle()
                            .fill(Color(hex: selectedCompanion.primaryColor).opacity(0.2))
                            .frame(width: 150, height: 150)
                        
                        Image(systemName: selectedCompanion.icon)
                            .font(.system(size: 60))
                            .foregroundColor(Color(hex: selectedCompanion.primaryColor))
                    }
                    
                    Text(selectedCompanion.displayName)
                        .font(.title2).fontWeight(.bold)
                        .foregroundColor(.white)
                    
                    Text(companionDescription(selectedCompanion))
                        .font(.body)
                        .foregroundColor(.gray)
                        .multilineTextAlignment(.center)
                        .padding(.horizontal)
                }
                .padding()
                .background(Color.gray.opacity(0.1))
                .cornerRadius(20)
                .padding(.horizontal)
                
                Spacer()
                
                Button(action: selectCompanion) {
                    Text("Select as Companion")
                        .fontWeight(.bold)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color(hex: selectedCompanion.primaryColor))
                        .foregroundColor(.white)
                        .cornerRadius(12)
                }
                .padding(.horizontal)
            }
            .padding(.top, 40)
        }
        .navigationTitle("Companions")
        .navigationBarTitleDisplayMode(.inline)
    }
    
    func companionDescription(_ world: WorldType) -> String {
        switch world {
        case .classic: return "The original companion with a timeless appeal. Perfect for classic entertainment lovers."
        case .boy: return "Energetic and adventurous. Always ready for action-packed experiences."
        case .girl: return "Elegant and graceful. Brings a touch of sophistication to your viewing."
        case .femboy: return "Unique and vibrant. Perfect for those who love neon and pop culture."
        }
    }
    
    func selectCompanion() {
        userService.switchWorld(selectedCompanion)
        themeManager.switchWorld(selectedCompanion)
    }
}

struct CompanionCard: View {
    let world: WorldType
    let isSelected: Bool
    let onSelect: () -> Void
    
    var body: some View {
        Button(action: onSelect) {
            VStack(spacing: 12) {
                ZStack {
                    Circle()
                        .fill(Color(hex: world.primaryColor).opacity(isSelected ? 0.3 : 0.1))
                        .frame(width: 80, height: 80)
                    
                    Image(systemName: world.icon)
                        .font(.system(size: 35))
                        .foregroundColor(Color(hex: world.primaryColor))
                }
                .overlay(
                    Circle()
                        .stroke(isSelected ? Color(hex: world.primaryColor) : Color.clear, lineWidth: 3)
                )
                
                Text(world.displayName)
                    .font(.caption)
                    .foregroundColor(isSelected ? .white : .gray)
            }
            .padding(8)
            .background(isSelected ? Color(hex: world.primaryColor).opacity(0.1) : Color.clear)
            .cornerRadius(16)
        }
    }
}