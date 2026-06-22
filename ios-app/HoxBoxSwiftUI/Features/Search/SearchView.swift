import SwiftUI

struct SearchView: View {
    @State private var query = ""
    @State private var results: [Series] = []
    @State private var recentSearches: [String] = []
    @State private var isLoading = false
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 0) {
                // Search Bar
                HStack {
                    Image(systemName: "magnifyingglass")
                        .foregroundColor(.gray)
                    
                    TextField("Search series...", text: $query)
                        .foregroundColor(.white)
                        .onChange(of: query) { newValue in
                            performSearch(query: newValue)
                        }
                    
                    if !query.isEmpty {
                        Button(action: { query = ""; results = [] }) {
                            Image(systemName: "xmark.circle.fill")
                                .foregroundColor(.gray)
                        }
                    }
                }
                .padding()
                .background(Color.gray.opacity(0.2))
                .cornerRadius(12)
                .padding()
                
                if isLoading {
                    Spacer()
                    ProgressView()
                        .progressViewStyle(CircularProgressViewStyle(tint: .red))
                    Spacer()
                } else if results.isEmpty && !query.isEmpty {
                    Spacer()
                    VStack(spacing: 12) {
                        Image(systemName: "magnifyingglass")
                            .font(.system(size: 50))
                            .foregroundColor(.gray)
                        Text("No results found")
                            .foregroundColor(.gray)
                    }
                    Spacer()
                } else if results.isEmpty {
                    // Recent Searches
                    if !recentSearches.isEmpty {
                        VStack(alignment: .leading, spacing: 12) {
                            HStack {
                                Text("Recent Searches")
                                    .font(.headline)
                                    .foregroundColor(.white)
                                Spacer()
                                Button("Clear") {
                                    recentSearches = []
                                }
                                .foregroundColor(.red)
                            }
                            .padding(.horizontal)
                            
                            ForEach(recentSearches, id: \.self) { search in
                                Button(action: { query = search }) {
                                    HStack {
                                        Image(systemName: "clock")
                                            .foregroundColor(.gray)
                                        Text(search)
                                            .foregroundColor(.white)
                                        Spacer()
                                    }
                                    .padding(.horizontal)
                                }
                            }
                        }
                    }
                    Spacer()
                } else {
                    ScrollView {
                        LazyVStack(spacing: 12) {
                            ForEach(results) { series in
                                NavigationLink(destination: SeriesDetailView(series: series)) {
                                    SearchResultRow(series: series)
                                }
                            }
                        }
                        .padding()
                    }
                }
            }
        }
        .navigationTitle("Search")
        .navigationBarTitleDisplayMode(.inline)
    }
    
    private func performSearch(query: String) {
        guard !query.isEmpty else {
            results = []
            return
        }
        
        isLoading = true
        
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.3) {
            isLoading = false
            // Mock results
            results = [
                Series(id: "1", title: "Search Result", description: "", thumbnail: "", banner: "", year: 2024, rating: 8.5, episodes: 12, duration: 24, genre: [], world: .classic, isTrending: true, isPopular: true, progress: 0)
            ]
            addToRecent(query)
        }
    }
    
    private func addToRecent(_ query: String) {
        recentSearches.removeAll { $0 == query }
        recentSearches.insert(query, at: 0)
        if recentSearches.count > 10 {
            recentSearches = Array(recentSearches.prefix(10))
        }
    }
}

struct SearchResultRow: View {
    let series: Series
    
    var body: some View {
        HStack(spacing: 12) {
            AsyncImage(url: URL(string: series.thumbnail)) { image in
                image.resizable()
            } placeholder: {
                Rectangle().fill(Color.gray.opacity(0.3))
            }
            .frame(width: 80, height: 50)
            .cornerRadius(8)
            
            VStack(alignment: .leading) {
                Text(series.title)
                    .fontWeight(.medium)
                    .foregroundColor(.white)
                Text("\(series.episodes) episodes")
                    .font(.caption)
                    .foregroundColor(.gray)
            }
            
            Spacer()
            
            Image(systemName: "chevron.right")
                .foregroundColor(.gray)
        }
        .padding()
        .background(Color.gray.opacity(0.1))
        .cornerRadius(12)
    }
}

struct CategoriesView: View {
    let categories = ["Action", "Romance", "Comedy", "Drama", "Horror", "Sci-Fi", "Fantasy", "Mystery"]
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            ScrollView {
                LazyVGrid(columns: [
                    GridItem(.flexible()),
                    GridItem(.flexible())
                ], spacing: 16) {
                    ForEach(categories, id: \.self) { category in
                        NavigationLink(destination: SearchView()) {
                            CategoryCard(name: category)
                        }
                    }
                }
                .padding()
            }
        }
        .navigationTitle("Categories")
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct CategoryCard: View {
    let name: String
    
    var body: some View {
        ZStack {
            RoundedRectangle(cornerRadius: 16)
                .fill(Color.red.opacity(0.3))
                .frame(height: 100)
            
            Text(name)
                .fontWeight(.bold)
                .foregroundColor(.white)
        }
    }
}
