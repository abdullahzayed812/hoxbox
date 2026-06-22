import SwiftUI

struct HomeView: View {
    @EnvironmentObject var themeManager: ThemeManager
    
    var trending: [Series] = [
        Series(id: "1", title: "Demon Slayer", description: "Action", thumbnail: "", year: 2019, rating: 8.7, episodes: 26, duration: 24, world: .boy, progress: 0),
        Series(id: "2", title: "Attack on Titan", description: "Dark Fantasy", thumbnail: "", year: 2013, rating: 9.0, episodes: 87, duration: 24, world: .boy, progress: 0),
    ]
    
    var body: some View {
        ZStack {
            themeManager.currentTheme.backgroundColor.ignoresSafeArea()
            LinearGradient(colors: [Color.black.opacity(0.75), Color.black.opacity(0.98)], startPoint: .top, endPoint: .bottom)
                .ignoresSafeArea()

            ScrollView(showsIndicators: false) {
                VStack(alignment: .leading, spacing: 24) {
                    CinematicSectionTitle(
                        title: "Trending Now",
                        subtitle: "Premium stories and exclusive episodes for your world."
                    )

                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 16) {
                            ForEach(trending) { series in
                                CinematicCard(accent: themeManager.currentTheme.accentColor) {
                                    VStack(alignment: .leading, spacing: 12) {
                                        RoundedRectangle(cornerRadius: 20)
                                            .fill(series.world.primaryColor.opacity(0.18))
                                            .frame(width: 180, height: 240)
                                            .overlay(
                                                Text(series.title.prefix(1))
                                                    .font(.system(size: 56, weight: .black))
                                                    .foregroundColor(.white.opacity(0.28))
                                            )

                                        Text(series.title)
                                            .font(.headline)
                                            .fontWeight(.bold)
                                            .foregroundColor(.white)

                                        Text(series.description)
                                            .font(.subheadline)
                                            .foregroundColor(.white.opacity(0.75))
                                    }
                                }
                            }
                        }
                        .padding(.horizontal)
                    }

                    CinematicCard(accent: themeManager.currentTheme.accentColor) {
                        VStack(alignment: .leading, spacing: 16) {
                            Text("Spotlight Episode")
                                .font(.title3)
                                .fontWeight(.bold)
                                .foregroundColor(.white)

                            Text("Your next immersive binge is waiting with cinematic depth and bold visuals.")
                                .foregroundColor(.white.opacity(0.75))
                                .font(.subheadline)

                            CinematicButton(title: "Continue Watching", accent: themeManager.currentTheme.accentColor) {
                                // Placeholder action
                            }
                        }
                    }
                }
                .padding(.vertical, 24)
            }
        }
        .navigationTitle("Home")
    }
}
