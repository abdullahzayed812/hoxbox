import SwiftUI

// MARK: - Category Model
public struct Category: Identifiable, Codable, Hashable {
    public let id: String
    public let name: String
    public let nameAr: String
    public let icon: String
    public let color: String
    public let dramaCount: Int
    
    public init(id: String, name: String, nameAr: String, icon: String, color: String, dramaCount: Int) {
        self.id = id
        self.name = name
        self.nameAr = nameAr
        self.icon = icon
        self.color = color
        self.dramaCount = dramaCount
    }
    
    public var displayName: String { nameAr }
}

// MARK: - Categories View Model
@MainActor
public class CategoriesViewModel: ObservableObject {
    @Published public var categories: [Category] = []
    @Published public var selectedCategory: Category?
    @Published public var dramasInCategory: [Drama] = []
    @Published public var isLoading: Bool = false
    
    public static let shared = CategoriesViewModel()
    
    private init() {
        loadCategories()
    }
    
    public func loadCategories() {
        categories = [
            Category(id: "romance", name: "Romance", nameAr: "رومانسي", icon: "heart.fill", color: "EC4899", dramaCount: 45),
            Category(id: "drama", name: "Drama", nameAr: "دراما", icon: "theatermasks.fill", color: "8B5CF6", dramaCount: 38),
            Category(id: "comedy", name: "Comedy", nameAr: "كوميدي", icon: "face.smiling.fill", color: "F59E0B", dramaCount: 29),
            Category(id: "thriller", name: "Thriller", nameAr: "إثارة", icon: "bolt.fill", color: "EF4444", dramaCount: 22),
            Category(id: "action", name: "Action", nameAr: "أكشن", icon: "flame.fill", color: "F97316", dramaCount: 31),
            Category(id: "historical", name: "Historical", nameAr: "تاريخي", icon: "building.columns.fill", color: "D97706", dramaCount: 18),
            Category(id: "fantasy", name: "Fantasy", nameAr: "فانتازيا", icon: "wand.and.stars", color: "7C3AED", dramaCount: 24),
            Category(id: "scifi", name: "Sci-Fi", nameAr: "خيال علمي", icon: "atom", color: "06B6D4", dramaCount: 15)
        ]
    }
    
    public func selectCategory(_ category: Category) {
        selectedCategory = category
        Task {
            await loadDramasForCategory(category.id)
        }
    }
    
    public func loadDramasForCategory(_ categoryId: String) async {
        isLoading = true
        // Simulate API call
        try? await Task.sleep(nanoseconds: 500_000_000)
        dramasInCategory = Repository.shared.dramas.filter { $0.category == categoryId }
        isLoading = false
    }
}

// MARK: - Categories Grid View
public struct CategoriesGridView: View {
    @ObservedObject private var viewModel = CategoriesViewModel.shared
    @ObservedObject private var themeEngine = ThemeEngine.shared
    public var body: some View {
        ScrollView {
            LazyVGrid(columns: [
                GridItem(.flexible(), spacing: 16),
                GridItem(.flexible(), spacing: 16)
            ], spacing: 16) {
                ForEach(viewModel.categories) { category in
                    CategoryCard(category: category)
                        .onTapGesture {
                            viewModel.selectCategory(category)
                        }
                }
            }
            .padding()
        }
        .background(
            LinearGradient(colors: [Color.black, Color(red: 0.08, green: 0.05, blue: 0.15)], startPoint: .topLeading, endPoint: .bottomTrailing)
                .ignoresSafeArea()
        )
        .navigationTitle("التصنيفات")
        .navigationBarTitleDisplayMode(.large)
    }
}

// MARK: - Category Card
public struct CategoryCard: View {
    let category: Category
    @ObservedObject private var themeEngine = ThemeEngine.shared
    public var body: some View {
        VStack(spacing: 12) {
            ZStack {
                Circle()
                    .fill(Color(hex: category.color).opacity(0.2))
                    .frame(width: 60, height: 60)
                Image(systemName: category.icon)
                    .font(.title2)
                    .foregroundColor(Color(hex: category.color))
            }
            
            Text(category.displayName)
                .font(.headline)
                .foregroundColor(themeEngine.colors.textPrimary)
            
            Text("\(category.dramaCount) دراما")
                .font(.caption)
                .foregroundColor(themeEngine.colors.textSecondary)
        }
        .padding()
        .frame(maxWidth: .infinity)
        .background(
            RoundedRectangle(cornerRadius: 24, style: .continuous)
                .fill(Color(hex: category.color).opacity(0.12))
                .background(.ultraThinMaterial)
        )
        .cornerRadius(24)
        .shadow(color: Color(hex: category.color).opacity(0.22), radius: 24, x: 0, y: 16)
    }
}

// MARK: - Category Detail View
public struct CategoryDetailView: View {
    let category: Category
    @ObservedObject private var viewModel = CategoriesViewModel.shared
    @ObservedObject private var themeEngine = ThemeEngine.shared
    public var body: some View {
        ScrollView {
            if viewModel.isLoading {
                ProgressView()
                    .padding(.top, 100)
            } else if viewModel.dramasInCategory.isEmpty {
                VStack(spacing: 20) {
                    Image(systemName: "film")
                        .font(.system(size: 60))
                        .foregroundColor(themeEngine.colors.textSecondary)
                    Text("لا توجد دراما في هذا التصنيف")
                        .foregroundColor(themeEngine.colors.textSecondary)
                }
                .padding(.top, 100)
            } else {
                LazyVStack(spacing: 16) {
                    ForEach(viewModel.dramasInCategory) { drama in
                        NavigationLink(destination: DramaDetailView(drama: drama)) {
                            DramaRowView(drama: drama)
                        }
                    }
                }
                .padding()
            }
        }
        .background(
            LinearGradient(colors: [Color.black, Color(red: 0.08, green: 0.05, blue: 0.15)], startPoint: .topLeading, endPoint: .bottomTrailing)
                .ignoresSafeArea()
        )
        .navigationTitle(category.displayName)
        .onAppear {
            Task { await viewModel.loadDramasForCategory(category.id) }
        }
    }
}

// MARK: - Drama Row View
public struct DramaRowView: View {
    let drama: Drama
    @ObservedObject private var themeEngine = ThemeEngine.shared
    public var body: some View {
        HStack(spacing: 16) {
            AsyncImage(url: URL(string: drama.thumbnail)) { image in
                image.resizable().aspectRatio(contentMode: .fill)
            } placeholder: {
                Rectangle().fill(Color.gray.opacity(0.3))
            }
            .frame(width: 100, height: 60)
            .cornerRadius(8)
            
            VStack(alignment: .leading, spacing: 4) {
                Text(drama.title)
                    .font(.headline)
                    .foregroundColor(themeEngine.colors.textPrimary)
                    .lineLimit(1)
                
                HStack(spacing: 8) {
                    Label("\(drama.episodeCount)", systemImage: "play.rectangle.fill")
                    Label("\(drama.viewCount)", systemImage: "eye.fill")
                }
                .font(.caption)
                .foregroundColor(themeEngine.colors.textSecondary)
            }
            
            Spacer()
            
            Image(systemName: "chevron.left")
                .foregroundColor(themeEngine.colors.textSecondary)
        }
        .padding()
        .background(themeEngine.colors.surface)
        .cornerRadius(12)
    }
}

// MARK: - Drama Detail View
public struct DramaDetailView: View {
    let drama: Drama
    @ObservedObject private var themeEngine = ThemeEngine.shared
    public var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                AsyncImage(url: URL(string: drama.thumbnail)) { image in
                    image.resizable().aspectRatio(contentMode: .fill)
                } placeholder: {
                    Rectangle().fill(Color.gray.opacity(0.3))
                }
                .frame(height: 200)
                .clipped()
                
                VStack(alignment: .leading, spacing: 12) {
                    Text(drama.title)
                        .font(.title2.bold())
                        .foregroundColor(themeEngine.colors.textPrimary)
                    
                    HStack(spacing: 16) {
                        Label("\(drama.episodeCount) حلقات", systemImage: "play.rectangle.fill")
                        Label("\(drama.viewCount) مشاهدة", systemImage: "eye.fill")
                        if drama.isPremium { PremiumBadge() }
                    }
                    .font(.caption)
                    .foregroundColor(themeEngine.colors.textSecondary)
                    
                    Text(drama.description)
                        .font(.body)
                        .foregroundColor(themeEngine.colors.textSecondary)
                        .padding(.top, 8)
                }
                .padding(.horizontal)
                
                Text("الحلقات")
                    .font(.headline)
                    .foregroundColor(themeEngine.colors.textPrimary)
                    .padding(.horizontal)
                    .padding(.top, 8)
                
                LazyVStack(spacing: 12) {
                    ForEach(drama.episodes, id: \.id) { episode in
                        EpisodeRowView(episode: episode, dramaId: drama.id)
                    }
                }
                .padding(.horizontal)
            }
        }
        .background(
            LinearGradient(colors: [Color.black, Color(red: 0.08, green: 0.05, blue: 0.15)], startPoint: .topLeading, endPoint: .bottomTrailing)
                .ignoresSafeArea()
        )
        .navigationBarTitleDisplayMode(.inline)
    }
}

// MARK: - Episode Row View
public struct EpisodeRowView: View {
    let episode: Episode
    let dramaId: String
    @ObservedObject private var themeEngine = ThemeEngine.shared
    @ObservedObject private var guestManager = GuestModeManager.shared
    public var body: some View {
        NavigationLink(destination: VideoPlayerView(episodeId: episode.id, dramaId: dramaId)) {
            HStack(spacing: 16) {
                ZStack {
                    AsyncImage(url: URL(string: episode.thumbnail)) { image in
                        image.resizable().aspectRatio(contentMode: .fill)
                    } placeholder: {
                        Rectangle().fill(Color.gray.opacity(0.3))
                    }
                    .frame(width: 120, height: 70)
                    .cornerRadius(8)
                    
                    Image(systemName: episode.isUnlocked ? "play.circle.fill" : "lock.fill")
                        .font(.title)
                        .foregroundColor(.white)
                }
                
                VStack(alignment: .leading, spacing: 4) {
                    Text(episode.title)
                        .font(.headline)
                        .foregroundColor(themeEngine.colors.textPrimary)
                    
                    Text(episode.duration)
                        .font(.caption)
                        .foregroundColor(themeEngine.colors.textSecondary)
                }
                
                Spacer()
                
                if !episode.isUnlocked {
                    Text("\(episode.price) 💰")
                        .font(.caption.bold())
                        .foregroundColor(.orange)
                }
            }
            .padding()
            .background(themeEngine.colors.surface)
            .cornerRadius(12)
        }
    }
}