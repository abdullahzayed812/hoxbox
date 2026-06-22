import SwiftUI

struct SearchView: View {
    @State private var query = ""
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()

            ScrollView(showsIndicators: false) {
                VStack(spacing: 24) {
                    CinematicSectionTitle(
                        title: "Search",
                        subtitle: "Find every series, episode, and world in one cinematic search."
                    )

                    CinematicCard(accent: Color.white.opacity(0.3)) {
                        HStack(spacing: 14) {
                            Image(systemName: "magnifyingglass")
                                .foregroundColor(.white.opacity(0.7))
                            TextField("Search titles, worlds, or heroes...", text: $query)
                                .foregroundColor(.white)
                                .placeholder(when: query.isEmpty) {
                                    Text("Search titles, worlds, or heroes...")
                                        .foregroundColor(.white.opacity(0.45))
                                }
                        }
                        .padding(.vertical, 14)
                    }

                    CinematicCard(accent: Color.white.opacity(0.3)) {
                        VStack(spacing: 18) {
                            Image(systemName: "sparkles")
                                .font(.system(size: 48))
                                .foregroundColor(.white.opacity(0.35))

                            Text("Search for your favorite series")
                                .foregroundColor(.white.opacity(0.75))
                                .font(.subheadline)
                                .multilineTextAlignment(.center)
                                .lineLimit(2)
                        }
                        .frame(maxWidth: .infinity)
                    }
                }
                .padding(.horizontal)
                .padding(.vertical, 24)
            }
        }
        .navigationTitle("Search")
    }
}
