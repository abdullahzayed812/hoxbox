import SwiftUI

struct VideoPlayerView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var isPlaying = false
    @State private var currentTime: Double = 0
    @State private var duration: Double = 1440
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack {
                // Top Bar
                HStack {
                    Button(action: { dismiss() }) {
                        Image(systemName: "xmark")
                            .font(.title2)
                            .foregroundColor(.white)
                    }
                    
                    Spacer()
                    
                    Text("Episode 1")
                        .foregroundColor(.white)
                    
                    Spacer()
                    
                    Menu {
                        Button("Quality: Auto") { }
                        Button("Speed: 1x") { }
                        Button("Subtitles") { }
                    } label: {
                        Image(systemName: "ellipsis")
                            .font(.title2)
                            .foregroundColor(.white)
                    }
                }
                .padding()
                
                Spacer()
                
                // Video Placeholder
                RoundedRectangle(cornerRadius: 12)
                    .fill(Color.gray.opacity(0.3))
                    .aspectRatio(16/9, contentMode: .fit)
                    .padding()
                
                Text("Video Player - Integrate with AVPlayer")
                    .foregroundColor(.gray)
                
                Spacer()
                
                // Controls
                VStack(spacing: 16) {
                    // Progress
                    Slider(value: $currentTime, in: 0...duration)
                        .accentColor(.red)
                    
                    HStack {
                        Text(formatTime(currentTime))
                        Spacer()
                        Text("-" + formatTime(duration - currentTime))
                    }
                    .font(.caption)
                    .foregroundColor(.white)
                    
                    // Play Controls
                    HStack(spacing: 60) {
                        Button(action: { currentTime = max(0, currentTime - 10) }) {
                            Image(systemName: "gobackward.10")
                                .font(.system(size: 35))
                                .foregroundColor(.white)
                        }
                        
                        Button(action: { isPlaying.toggle() }) {
                            Image(systemName: isPlaying ? "pause.fill" : "play.fill")
                                .font(.system(size: 50))
                                .foregroundColor(.white)
                        }
                        
                        Button(action: { currentTime = min(duration, currentTime + 10) }) {
                            Image(systemName: "goforward.10")
                                .font(.system(size: 35))
                                .foregroundColor(.white)
                        }
                    }
                }
                .padding()
                
                Spacer()
            }
        }
        .onAppear {
            CoinService.shared.earnCoins(seconds: 60)
        }
    }
    
    func formatTime(_ seconds: Double) -> String {
        let mins = Int(seconds) / 60
        let secs = Int(seconds) % 60
        return String(format: "%02d:%02d", mins, secs)
    }
}

struct EpisodeCompleteView: View {
    @Environment(\.dismiss) private var dismiss
    let episodeNumber = 1
    
    var body: some View {
        ZStack {
            Color.black.opacity(0.95).ignoresSafeArea()
            
            VStack(spacing: 32) {
                Spacer()
                
                Image(systemName: "checkmark.circle.fill")
                    .font(.system(size: 80))
                    .foregroundColor(.green)
                
                Text("Episode \(episodeNumber) Complete!")
                    .font(.title).fontWeight(.bold)
                    .foregroundColor(.white)
                
                // Coins earned
                HStack {
                    Image(systemName: "bitcoinsign.circle.fill")
                        .font(.title)
                        .foregroundColor(.yellow)
                    Text("+20 Coins")
                        .font(.title2).fontWeight(.bold)
                        .foregroundColor(.yellow)
                }
                
                Text("You've earned free coins for watching!")
                    .foregroundColor(.gray)
                
                Spacer()
                
                Button(action: {}) {
                    Text("Next Episode")
                        .fontWeight(.bold)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.red)
                        .foregroundColor(.white)
                        .cornerRadius(12)
                }
                
                Button(action: { dismiss() }) {
                    Text("Back to Series")
                        .foregroundColor(.gray)
                }
            }
            .padding(24)
        }
    }
}

struct UnlockScreenView: View {
    @Environment(\.dismiss) private var dismiss
    let requiredCoins = 100
    
    var body: some View {
        ZStack {
            Color.black.opacity(0.95).ignoresSafeArea()
            
            VStack(spacing: 32) {
                Spacer()
                
                Image(systemName: "lock.fill")
                    .font(.system(size: 80))
                    .foregroundColor(.yellow)
                
                Text("Unlock Episode")
                    .font(.title).fontWeight(.bold)
                    .foregroundColor(.white)
                
                Text("This episode requires coins to unlock")
                    .foregroundColor(.gray)
                
                HStack {
                    Image(systemName: "bitcoinsign.circle.fill")
                        .font(.title)
                        .foregroundColor(.yellow)
                    Text("\(requiredCoins) Coins")
                        .font(.title2).fontWeight(.bold)
                        .foregroundColor(.yellow)
                }
                
                Text("Your balance: \(CoinService.shared.balance) coins")
                    .foregroundColor(.gray)
                
                Spacer()
                
                Button(action: {}) {
                    Text("Watch Ad to Unlock")
                        .fontWeight(.bold)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.red)
                        .foregroundColor(.white)
                        .cornerRadius(12)
                }
                
                Button(action: { dismiss() }) {
                    Text("Cancel")
                        .foregroundColor(.gray)
                }
            }
            .padding(24)
        }
    }
}
