import SwiftUI

struct ProfileView: View {
    @EnvironmentObject var userService: UserService
    @EnvironmentObject var themeManager: ThemeManager
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()

            ScrollView(showsIndicators: false) {
                VStack(spacing: 22) {
                    CinematicCard(accent: themeManager.currentTheme.accentColor) {
                        VStack(spacing: 18) {
                            ZStack {
                                Circle()
                                    .fill(themeManager.currentTheme.accentColor.opacity(0.3))
                                    .frame(width: 110, height: 110)
                                Text(String(userService.currentUser?.name.prefix(1).uppercased() ?? "G"))
                                    .font(.system(size: 42, weight: .black))
                                    .foregroundColor(.white)
                            }

                            VStack(spacing: 4) {
                                Text(userService.currentUser?.name ?? "Guest")
                                    .font(.title2)
                                    .fontWeight(.black)
                                    .foregroundColor(.white)

                                Text("Profile Star")
                                    .font(.caption)
                                    .foregroundColor(.white.opacity(0.65))
                            }
                        }
                    }

                    CinematicCard(accent: themeManager.currentTheme.accentColor) {
                        HStack(spacing: 16) {
                            ProfileStat(value: "\(userService.currentUser?.watchedHours ?? 0)h", label: "Watched")
                            ProfileStat(value: "\(userService.currentUser?.coins ?? 0)", label: "Coins", accent: .yellow)
                            ProfileStat(value: "\(userService.currentUser?.favorites ?? 0)", label: "Favorites")
                        }
                    }

                    CinematicCard(accent: themeManager.currentTheme.accentColor) {
                        VStack(spacing: 14) {
                            Text("Worlds")
                                .font(.headline)
                                .foregroundColor(.white)
                                .frame(maxWidth: .infinity, alignment: .leading)

                            HStack(spacing: 12) {
                                ForEach(WorldType.allCases, id: \.self) { world in
                                    Button(action: { userService.switchWorld(world); themeManager.switchWorld(world) }) {
                                        VStack(spacing: 8) {
                                            Circle()
                                                .fill(Color(hex: world.primaryColor))
                                                .frame(width: 42, height: 42)

                                            Text(world.displayName)
                                                .font(.caption2)
                                                .fontWeight(.semibold)
                                        }
                                        .foregroundColor(userService.currentUser?.world == world ? .white : .gray)
                                        .padding(10)
                                        .background(userService.currentUser?.world == world ? Color.white.opacity(0.08) : Color.white.opacity(0.03))
                                        .cornerRadius(16)
                                    }
                                }
                            }
                        }
                    }

                    CinematicButton(title: "Logout", accent: .red) {
                        userService.logout()
                    }
                }
                .padding(.horizontal)
                .padding(.vertical, 24)
            }
        }
        .navigationTitle("Profile")
    }

    @ViewBuilder
    private func ProfileStat(value: String, label: String, accent: Color = .white) -> some View {
        VStack(spacing: 6) {
            Text(value)
                .font(.title3)
                .fontWeight(.black)
                .foregroundColor(accent)
            Text(label)
                .font(.caption)
                .foregroundColor(.white.opacity(0.65))
        }
        .frame(maxWidth: .infinity)
    }
}
