import SwiftUI

struct SettingsView: View {
    @State private var notifications = true
    @State private var autoplay = true
    @State private var quality = "Auto"
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()

            ScrollView(showsIndicators: false) {
                VStack(spacing: 20) {
                    CinematicCard(accent: themeManager.currentTheme.accentColor) {
                        VStack(alignment: .leading, spacing: 16) {
                            Text("Playback")
                                .font(.headline)
                                .foregroundColor(.white)

                            Toggle("Autoplay next episode", isOn: $autoplay)
                                .toggleStyle(SwitchToggleStyle(tint: themeManager.currentTheme.accentColor))
                                .foregroundColor(.white)

                            Toggle("Notifications", isOn: $notifications)
                                .toggleStyle(SwitchToggleStyle(tint: themeManager.currentTheme.accentColor))
                                .foregroundColor(.white)

                            Picker("Video Quality", selection: $quality) {
                                Text("Auto").tag("Auto")
                                Text("1080p").tag("1080p")
                                Text("720p").tag("720p")
                                Text("480p").tag("480p")
                            }
                            .pickerStyle(.segmented)
                        }
                    }

                    CinematicCard(accent: themeManager.currentTheme.accentColor) {
                        VStack(alignment: .leading, spacing: 16) {
                            Text("World")
                                .font(.headline)
                                .foregroundColor(.white)

                            HStack {
                                Text("Current World")
                                    .foregroundColor(.white.opacity(0.85))
                                Spacer()
                                Text("Classic")
                                    .foregroundColor(.white.opacity(0.65))
                            }

                            NavigationLink(destination: WorldIntroView()) {
                                Text("Switch World")
                                    .fontWeight(.semibold)
                                    .padding(.vertical, 14)
                                    .frame(maxWidth: .infinity)
                                    .background(themeManager.currentTheme.accentColor)
                                    .foregroundColor(.white)
                                    .cornerRadius(18)
                            }
                        }
                    }

                    CinematicCard(accent: themeManager.currentTheme.accentColor) {
                        VStack(alignment: .leading, spacing: 16) {
                            Text("About")
                                .font(.headline)
                                .foregroundColor(.white)

                            SettingLink(title: "Privacy Policy", destination: LegalView())
                            SettingLink(title: "Terms of Service", destination: LegalView())
                            SettingLink(title: "Help & Support") {
                                Text("Help & Support")
                                    .foregroundColor(.white)
                            }
                        }
                    }

                    CinematicButton(title: "Logout", accent: .red) {
                        handleLogout()
                    }
                }
                .padding(.horizontal)
                .padding(.vertical, 24)
            }
        }
        .navigationTitle("Settings")
    }

    @ViewBuilder
    private func SettingLink<Content: View>(title: String, destination: Content) -> some View {
        NavigationLink(destination: destination) {
            HStack {
                Text(title)
                    .foregroundColor(.white)
                Spacer()
                Image(systemName: "chevron.right")
                    .foregroundColor(.white.opacity(0.6))
            }
            .padding(.vertical, 12)
            .padding(.horizontal, 14)
            .background(Color.white.opacity(0.02))
            .cornerRadius(16)
        }
    }

    @ViewBuilder
    private func SettingLink(title: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            HStack {
                Text(title)
                    .foregroundColor(.white)
                Spacer()
                Image(systemName: "chevron.right")
                    .foregroundColor(.white.opacity(0.6))
            }
            .padding(.vertical, 12)
            .padding(.horizontal, 14)
            .background(Color.white.opacity(0.02))
            .cornerRadius(16)
        }
    }
}

struct LegalView: View {
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    Text("Terms of Service")
                        .font(.title).fontWeight(.bold)
                        .foregroundColor(.white)
                    
                    Text("""
                    By using HOXBOX, you agree to these terms.
                    
                    1. Account Terms
                    You must be 13+ to create an account.
                    
                    2. Content
                    All content is for entertainment purposes only.
                    
                    3. Coins System
                    Coins are free rewards earned through watching.
                    No real money value. No refunds.
                    
                    4. Privacy
                    We collect minimal data to improve your experience.
                    
                    5. Termination
                    We may terminate accounts that violate these terms.
                    """)
                    .foregroundColor(.gray)
                }
                .padding()
            }
        }
        .navigationTitle("Legal")
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct LibraryView: View {
    @State private var selectedTab = "History"
    
    let tabs = ["History", "Favorites", "Downloads"]
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 0) {
                HStack(spacing: 0) {
                    ForEach(tabs, id: \.self) { tab in
                        Button(action: { selectedTab = tab }) {
                            VStack(spacing: 8) {
                                Text(tab)
                                    .font(.subheadline)
                                    .fontWeight(selectedTab == tab ? .bold : .regular)
                                
                                Rectangle()
                                    .fill(selectedTab == tab ? Color.red : Color.clear)
                                    .frame(height: 2)
                            }
                        }
                        .foregroundColor(selectedTab == tab ? .white : .gray)
                        .frame(maxWidth: .infinity)
                    }
                }
                .padding(.horizontal)
                
                ScrollView {
                    VStack(spacing: 16) {
                        ForEach(0..<5, id: \.self) { _ in
                            LibraryItemRow()
                        }
                    }
                    .padding()
                }
            }
        }
        .navigationTitle("Library")
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct LibraryItemRow: View {
    var body: some View {
        HStack(spacing: 12) {
            Rectangle()
                .fill(Color.gray.opacity(0.3))
                .frame(width: 100, height: 60)
                .cornerRadius(8)
            
            VStack(alignment: .leading) {
                Text("Series Title")
                    .fontWeight(.medium)
                    .foregroundColor(.white)
                Text("Episode 5 • 2 hours ago")
                    .font(.caption)
                    .foregroundColor(.gray)
            }
            
            Spacer()
        }
        .padding()
        .background(Color.gray.opacity(0.1))
        .cornerRadius(12)
    }
}

struct NotificationsView: View {
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            ScrollView {
                VStack(spacing: 12) {
                    ForEach(0..<10, id: \.self) { _ in
                        NotificationRow()
                    }
                }
                .padding()
            }
        }
        .navigationTitle("Notifications")
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct NotificationRow: View {
    var body: some View {
        HStack(spacing: 12) {
            Circle()
                .fill(Color.red.opacity(0.2))
                .frame(width: 50, height: 50)
                .overlay(
                    Image(systemName: "bell.fill")
                        .foregroundColor(.red)
                )
            
            VStack(alignment: .leading) {
                Text("New Episode Available")
                    .fontWeight(.medium)
                    .foregroundColor(.white)
                Text("Demon Slayer Season 3 is now available")
                    .font(.caption)
                    .foregroundColor(.gray)
            }
            
            Spacer()
            
            Text("2h")
                .font(.caption)
                .foregroundColor(.gray)
        }
        .padding()
        .background(Color.gray.opacity(0.1))
        .cornerRadius(12)
    }
}
