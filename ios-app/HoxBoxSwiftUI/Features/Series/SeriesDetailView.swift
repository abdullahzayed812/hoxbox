import SwiftUI

struct SeriesDetailView: View {
    let series: Series
    
    var body: some View {
        ZStack {
            LinearGradient(colors: [Color.black, Color(red: 0.1, green: 0.03, blue: 0.14)], startPoint: .topLeading, endPoint: .bottomTrailing)
                .ignoresSafeArea()
            
            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    // Banner
                    ZStack(alignment: .bottomLeading) {
                        AsyncImage(url: URL(string: series.banner)) { image in
                            image.resizable()
                        } placeholder: {
                            Rectangle().fill(Color.gray.opacity(0.3))
                        }
                        .frame(height: 250)
                        .clipped()
                        
                        LinearGradient(colors: [.clear, .black], startPoint: .top, endPoint: .bottom)
                        
                        Button(action: {}) {
                            HStack {
                                Image(systemName: "play.fill")
                                Text("Play")
                            }
                            .fontWeight(.bold)
                            .padding(.horizontal, 24)
                            .padding(.vertical, 12)
                            .background(Color.red)
                            .foregroundColor(.white)
                            .cornerRadius(25)
                        }
                        .padding()
                    }
                    
                    VStack(alignment: .leading, spacing: 12) {
                        Text(series.title)
                            .font(.title).fontWeight(.bold)
                            .foregroundColor(.white)
                        
                        HStack(spacing: 16) {
                            Label("\(series.episodes) eps", systemImage: "play.tv")
                            Label("\(series.duration) min", systemImage: "clock")
                            Label(String(series.year), systemImage: "calendar")
                            HStack(spacing: 4) {
                                Image(systemName: "star.fill")
                                    .foregroundColor(.yellow)
                                Text(String(format: "%.1f", series.rating))
                            }
                        }
                        .font(.caption)
                        .foregroundColor(.gray)
                        
                        ScrollView(.horizontal, showsIndicators: false) {
                            HStack(spacing: 8) {
                                ForEach(series.genre, id: \.self) { genre in
                                    Text(genre)
                                        .font(.caption)
                                        .padding(.horizontal, 12)
                                        .padding(.vertical, 6)
                                        .background(Color.gray.opacity(0.18))
                                        .cornerRadius(16)
                                        .foregroundColor(.white)
                                }
                            }
                        }
                        
                        Text(series.description)
                            .font(.body)
                            .foregroundColor(.gray)
                            .lineLimit(3)
                        
                        Text("Episodes")
                            .font(.headline)
                            .foregroundColor(.white)
                            .padding(.top, 8)
                        
                        ForEach(1...series.episodes, id: \.self) { ep in
                            EpisodeRow(number: ep, title: "Episode \(ep)", duration: series.duration)
                        }
                    }
                    .padding()
                }
            }
        }
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct EpisodeRow: View {
    let number: Int
    let title: String
    let duration: Int
    
    var body: some View {
        Button(action: {}) {
            HStack(spacing: 12) {
                ZStack {
                    Rectangle().fill(Color.gray.opacity(0.3))
                        .frame(width: 100, height: 56)
                        .cornerRadius(8)
                    
                    Text("\(number)")
                        .font(.caption).fontWeight(.bold)
                        .foregroundColor(.white)
                        .padding(6)
                        .background(Color.black.opacity(0.7))
                        .cornerRadius(4)
                }
                
                VStack(alignment: .leading, spacing: 4) {
                    Text(title)
                        .font(.subheadline).fontWeight(.medium)
                        .foregroundColor(.white)
                        .lineLimit(1)
                    Text("\(duration):00")
                        .font(.caption)
                        .foregroundColor(.gray)
                }
                
                Spacer()
                
                Image(systemName: "play.circle.fill")
                    .font(.title2)
                    .foregroundColor(.white)
            }
            .padding(.vertical, 8)
        }
    }
}
