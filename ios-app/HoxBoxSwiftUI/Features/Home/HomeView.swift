import SwiftUI

struct HomeView: View {
    @StateObject private var viewModel = SeriesService.shared
    @EnvironmentObject var themeManager: ThemeManager
    
    var body: some View {
        ZStack {
            themeManager.currentTheme.backgroundColor.ignoresSafeArea()
            
            if viewModel.isLoading {
                ProgressView()
                    .progressViewStyle(CircularProgressViewStyle(tint: .red))
            } else {
                ScrollView {
                    VStack(alignment: .leading, spacing: 24) {
                        // Continue Watching
                        if !viewModel.continueWatching.isEmpty {
                            SectionView(title: "Continue Watching", icon: "play.circle.fill") {
                                ScrollView(.horizontal, showsIndicators: false) {
                                    HStack(spacing: 16) {
                                        ForEach(viewModel.continueWatching) { series in
                                            NavigationLink(destination: SeriesDetailView(series: series)) {
                                                ContinueWatchingCard(series: series)
                                            }
                                        }
                                    }
                                    .padding(.horizontal)
                                }
                            }
                        }
                        
                        // Trending
                        SectionView(title: "Trending Now", icon: "flame.fill") {
                            ScrollView(.horizontal, showsIndicators: false) {
                                HStack(spacing: 16) {
                                    ForEach(viewModel.trending) { series in
                                        NavigationLink(destination: SeriesDetailView(series: series)) {
                                            SeriesCard(series: series)
                                        }
                                    }
                                }
                                .padding(.horizontal)
                            }
                        }
                        
                        // Popular
                        SectionView(title: "Popular", icon: "star.fill") {
                            LazyVGrid(columns: [
                                GridItem(.flexible()),
                                GridItem(.flexible())
                            ], spacing: 16) {
                                ForEach(viewModel.popular) { series in
                                    NavigationLink(destination: SeriesDetailView(series: series)) {
                                        GridSeriesCard(series: series)
                                    }
                                }
                            }
                            .padding(.horizontal)
                        }
                    }
                    .padding(.vertical)
                }
                .refreshable {
                    viewModel.loadAll()
                }
            }
        }
        .navigationTitle("Home")
        .navigationBarTitleDisplayMode(.inline)
        .onAppear {
            if viewModel.trending.isEmpty {
                viewModel.loadAll()
            }
        }
    }
}

struct SectionView<Content: View>: View {
    let title: String
    let icon: String
    let content: Content
    
    init(title: String, icon: String, @ViewBuilder content: () -> Content) {
        self.title = title
        self.icon = icon
        self.content = content()
    }
    
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                Image(systemName: icon)
                Text(title).fontWeight(.bold)
                Spacer()
            }
            .foregroundColor(.white)
            .padding(.horizontal)
            content
        }
    }
}

struct ContinueWatchingCard: View {
    let series: Series
    
    var body: some View {
        VStack(alignment: .leading) {
            ZStack(alignment: .bottomLeading) {
                AsyncImage(url: URL(string: series.thumbnail)) { image in
                    image.resizable()
                } placeholder: {
                    Rectangle().fill(Color.gray.opacity(0.3))
                }
                .frame(width: 160, height: 90)
                .cornerRadius(8)
                
                GeometryReader { geo in
                    Rectangle()
                        .fill(Color.red)
                        .frame(width: geo.size.width * CGFloat(series.progress), height: 4)
                }
                .frame(height: 4)
            }
            
            Text(series.title)
                .font(.caption)
                .foregroundColor(.white)
                .lineLimit(1)
        }
    }
}

struct SeriesCard: View {
    let series: Series
    
    var body: some View {
        VStack(alignment: .leading) {
            AsyncImage(url: URL(string: series.thumbnail)) { image in
                image.resizable()
            } placeholder: {
                Rectangle().fill(Color.gray.opacity(0.3))
            }
            .frame(width: 140, height: 200)
            .cornerRadius(12)
            
            Text(series.title)
                .font(.caption).fontWeight(.medium)
                .foregroundColor(.white)
                .lineLimit(2)
        }
    }
}

struct GridSeriesCard: View {
    let series: Series
    
    var body: some View {
        VStack(alignment: .leading) {
            AsyncImage(url: URL(string: series.thumbnail)) { image in
                image.resizable()
            } placeholder: {
                Rectangle().fill(Color.gray.opacity(0.3))
            }
            .aspectRatio(2/3, contentMode: .fit)
            .cornerRadius(12)
            
            Text(series.title)
                .font(.caption)
                .foregroundColor(.white)
                .lineLimit(1)
        }
    }
}
