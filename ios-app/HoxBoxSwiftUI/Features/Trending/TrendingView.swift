import SwiftUI

// MARK: - Trending View Model
@MainActor
public class TrendingViewModel: ObservableObject {
    @Published public var trendingDramas: [Drama] = []
    @Published public var topViewed: [Drama] = []
    @Published public var newlyAdded: [Drama] = []
    @Published public var topRated: [Drama] = []
    @Published public var isLoading: Bool = false
    @Published public var selectedTimeRange: TimeRange = .week
    
    public enum TimeRange: String, CaseIterable {
        case day = "اليوم"
        case week = "الأسبوع"
        case month = "الشهر"
        case all = "الكل"
    }
    
    public static let shared = TrendingViewModel()
    
    private init() {}
    
    public func loadTrending() async {
        isLoading = true
        // Simulate API call
        try? await Task.sleep(nanoseconds: 300_000_000)
        
        trendingDramas = Repository.shared.dramas
            .sorted { $0.viewCount > $1.viewCount }
            .prefix(10)
            .map { $0 }
        
        topViewed = trendingDramas.prefix(5).map { $0 }
        newlyAdded = Repository.shared.dramas.prefix(5).map { $0 }
        topRated = Repository.shared.dramas.sorted { $0.rating > $1.rating }.prefix(5).map { $0 }
        
        isLoading = false
    }
    
    public func changeTimeRange(_ range: TimeRange) {
        selectedTimeRange = range
        Task { await loadTrending() }
    }
}

// MARK: - Trending View
public struct TrendingView: View {
    @ObservedObject private var viewModel = TrendingViewModel.shared
    @ObservedObject private var themeEngine = ThemeEngine.shared
    public var body: some View {
        ScrollView {
            VStack(spacing: 24) {
                CinematicSectionTitle(title: "الترند", subtitle: "أحدث وأقوى المحتويات الآن")
                // Time Range Picker
                Picker("الفترة", selection: $viewModel.selectedTimeRange) {
                    ForEach(TrendingViewModel.TimeRange.allCases, id: \.self) { range in
                        Text(range.rawValue).tag(range)
                    }
                }
                .pickerStyle(.segmented)
                .padding(.horizontal)
                .onChange(of: viewModel.selectedTimeRange) { _, newValue in
                    viewModel.changeTimeRange(newValue)
                }
                
                if viewModel.isLoading {
                    ProgressView()
                        .padding(.top, 100)
                } else {
                    // Top Trending Section
                    TrendingSection(
                        title: "🔥 الأكثر مشاهدة",
                        dramas: viewModel.topViewed,
                        style: .featured
                    )
                    
                    // Newly Added
                    TrendingSection(
                        title: "✨ إضافات جديدة",
                        dramas: viewModel.newlyAdded,
                        style: .compact
                    )
                    
                    // Top Rated
                    TrendingSection(
                        title: "⭐ الأعلى تقييماً",
                        dramas: viewModel.topRated,
                        style: .compact
                    )
                    
                    // All Trending
                    TrendingSection(
                        title: "📊 الترند العام",
                        dramas: viewModel.trendingDramas,
                        style: .list
                    )
                }
            }
            .padding(.vertical)
        }
        .background(
            LinearGradient(colors: [Color.black, Color(red: 0.08, green: 0.05, blue: 0.16)], startPoint: .topLeading, endPoint: .bottomTrailing)
                .ignoresSafeArea()
        )
        .navigationTitle("الترند")
        .onAppear {
            Task { await viewModel.loadTrending() }
        }
    }
}

// MARK: - Trending Section Styles
public enum TrendingSectionStyle {
    case featured  // Large hero cards
    case compact   // Medium horizontal cards
    case list      // Vertical list
}

// MARK: - Trending Section
public struct TrendingSection: View {
    let title: String
    let dramas: [Drama]
    let style: TrendingSectionStyle
    @ObservedObject private var themeEngine = ThemeEngine.shared
    
    public var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text(title)
                .font(.headline)
                .foregroundColor(themeEngine.colors.textPrimary)
                .padding(.horizontal)
            
            switch style {
            case .featured:
                FeaturedCarousel(dramas: dramas)
            case .compact:
                CompactCarousel(dramas: dramas)
            case .list:
                ListCarousel(dramas: dramas)
            }
        }
    }
}

// MARK: - Featured Carousel
struct FeaturedCarousel: View {
    let dramas: [Drama]
    @ObservedObject private var themeEngine = ThemeEngine.shared
    var body: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 16) {
                ForEach(dramas) { drama in
                    NavigationLink(destination: DramaDetailView(drama: drama)) {
                        VStack(alignment: .leading, spacing: 8) {
                            ZStack(alignment: .topTrailing) {
                                AsyncImage(url: URL(string: drama.thumbnail)) { image in
                                    image.resizable().aspectRatio(contentMode: .fill)
                                } placeholder: {
                                    Rectangle().fill(Color.gray.opacity(0.3))
                                }
                                .frame(width: 280, height: 160)
                                .cornerRadius(12)
                                
                                if drama.isPremium {
                                    PremiumBadge()
                                        .padding(8)
                                }
                            }
                            
                            Text(drama.title)
                                .font(.headline)
                                .foregroundColor(themeEngine.colors.textPrimary)
                                .lineLimit(1)
                            
                            HStack {
                                Label("\(drama.viewCount)", systemImage: "eye.fill")
                                Spacer()
                                Label("\(drama.episodeCount)", systemImage: "play.rectangle.fill")
                            }
                            .font(.caption)
                            .foregroundColor(themeEngine.colors.textSecondary)
                        }
                        .frame(width: 280)
                    }
                }
            }
            .padding(.horizontal)
        }
    }
}

// MARK: - Compact Carousel
struct CompactCarousel: View {
    let dramas: [Drama]
    @ObservedObject private var themeEngine = ThemeEngine.shared
    var body: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 12) {
                ForEach(dramas) { drama in
                    NavigationLink(destination: DramaDetailView(drama: drama)) {
                        VStack(alignment: .leading, spacing: 6) {
                            ZStack(alignment: .topTrailing) {
                                AsyncImage(url: URL(string: drama.thumbnail)) { image in
                                    image.resizable().aspectRatio(contentMode: .fill)
                                } placeholder: {
                                    Rectangle().fill(Color.gray.opacity(0.3))
                                }
                                .frame(width: 140, height: 80)
                                .cornerRadius(8)
                                
                                if drama.isPremium {
                                    PremiumBadge()
                                        .scaleEffect(0.7)
                                        .padding(4)
                                }
                            }
                            
                            Text(drama.title)
                                .font(.caption.bold())
                                .foregroundColor(themeEngine.colors.textPrimary)
                                .lineLimit(1)
                            
                            Text("\(drama.viewCount) مشاهدة")
                                .font(.caption2)
                                .foregroundColor(themeEngine.colors.textSecondary)
                        }
                        .frame(width: 140)
                    }
                }
            }
            .padding(.horizontal)
        }
    }
}

// MARK: - List Carousel
struct ListCarousel: View {
    let dramas: [Drama]
    @ObservedObject private var themeEngine = ThemeEngine.shared
    var body: some View {
        LazyVStack(spacing: 12) {
            ForEach(Array(dramas.enumerated()), id: \.element.id) { index, drama in
                NavigationLink(destination: DramaDetailView(drama: drama)) {
                    HStack(spacing: 12) {
                        Text("\(index + 1)")
                            .font(.title2.bold())
                            .foregroundColor(themeEngine.colors.primary)
                            .frame(width: 30)
                        
                        AsyncImage(url: URL(string: drama.thumbnail)) { image in
                            image.resizable().aspectRatio(contentMode: .fill)
                        } placeholder: {
                            Rectangle().fill(Color.gray.opacity(0.3))
                        }
                        .frame(width: 80, height: 50)
                        .cornerRadius(6)
                        
                        VStack(alignment: .leading, spacing: 2) {
                            Text(drama.title)
                                .font(.subheadline.bold())
                                .foregroundColor(themeEngine.colors.textPrimary)
                                .lineLimit(1)
                            
                            Text("\(drama.viewCount) مشاهدة")
                                .font(.caption)
                                .foregroundColor(themeEngine.colors.textSecondary)
                        }
                        
                        Spacer()
                        
                        if drama.isPremium {
                            PremiumBadge()
                        }
                    }
                    .padding(.horizontal)
                }
            }
        }
    }
}