import SwiftUI

struct ProfileView: View {
    @EnvironmentObject var userService: UserService
    @EnvironmentObject var themeManager: ThemeManager
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            ScrollView {
                VStack(spacing: 24) {
                    // Profile Header
                    VStack(spacing: 12) {
                        ZStack {
                            Circle()
                                .fill(themeManager.currentTheme.accentColor)
                                .frame(width: 100, height: 100)
                            
                            Text(String(userService.currentUser?.name.prefix(1).uppercased() ?? "G"))
                                .font(.system(size: 40, weight: .bold))
                                .foregroundColor(.white)
                        }
                        
                        Text(userService.currentUser?.name ?? "Guest")
                            .font(.title2).fontWeight(.bold)
                            .foregroundColor(.white)
                        
                        Text(userService.currentUser?.email ?? "")
                            .font(.caption)
                            .foregroundColor(.gray)
                    }
                    .padding(.top, 20)
                    
                    // Stats
                    HStack(spacing: 0) {
                        StatItem(value: "\(userService.currentUser?.watchedHours ?? 0)h", label: "Watched")
                        Divider().frame(height: 40).background(Color.gray)
                        StatItem(value: "\(userService.currentUser?.coins ?? 0)", label: "Coins")
                        Divider().frame(height: 40).background(Color.gray)
                        StatItem(value: "\(userService.currentUser?.favorites ?? 0)", label: "Favorites")
                    }
                    .padding()
                    .background(Color.gray.opacity(0.1))
                    .cornerRadius(16)
                    .padding(.horizontal)
                    
                    // World Selector
                    VStack(alignment: .leading, spacing: 12) {
                        Text("Current World")
                            .font(.headline)
                            .foregroundColor(.white)
                        
                        HStack(spacing: 12) {
                            ForEach(WorldType.allCases, id: \.self) { world in
                                WorldButton(
                                    world: world,
                                    isSelected: userService.currentUser?.world == world,
                                    action: {
                                        userService.switchWorld(world)
                                        themeManager.switchWorld(world)
                                    }
                                )
                            }
                        }
                    }
                    .padding()
                    .background(Color.gray.opacity(0.1))
                    .cornerRadius(16)
                    .padding(.horizontal)
                    
                    // Menu
                    VStack(spacing: 2) {
                        ProfileMenuItem(icon: "heart", title: "Favorites", action: {})
                        ProfileMenuItem(icon: "clock", title: "Watch History", action: {})
                        ProfileMenuItem(icon: "bell", title: "Notifications", action: {})
                        ProfileMenuItem(icon: "gearshape", title: "Settings", action: {})
                        ProfileMenuItem(icon: "questionmark.circle", title: "Help & Support", action: {})
                    }
                    .background(Color.gray.opacity(0.1))
                    .cornerRadius(16)
                    .padding(.horizontal)
                    
                    // Logout
                    Button(action: { userService.logout() }) {
                        HStack {
                            Image(systemName: "rectangle.portrait.and.arrow.right")
                            Text("Logout")
                        }
                        .foregroundColor(.red)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.gray.opacity(0.1))
                        .cornerRadius(16)
                    }
                    .padding(.horizontal)
                }
                .padding(.bottom, 100)
            }
        }
        .navigationTitle("Profile")
        .navigationBarTitleDisplayMode(.inline)
    }
}

struct StatItem: View {
    let value: String
    let label: String
    
    var body: some View {
        VStack(spacing: 4) {
            Text(value)
                .font(.title2).fontWeight(.bold)
                .foregroundColor(.white)
            Text(label)
                .font(.caption)
                .foregroundColor(.gray)
        }
        .frame(maxWidth: .infinity)
    }
}

struct WorldButton: View {
    let world: WorldType
    let isSelected: Bool
    let action: () -> Void
    
    var body: some View {
        Button(action: action) {
            VStack(spacing: 8) {
                Image(systemName: world.icon)
                    .font(.title2)
                Text(world.displayName)
                    .font(.caption2)
            }
            .foregroundColor(isSelected ? .white : .gray)
            .frame(width: 70, height: 70)
            .background(isSelected ? Color(hex: world.primaryColor).opacity(0.3) : Color.clear)
            .overlay(
                RoundedRectangle(cornerRadius: 12)
                    .stroke(isSelected ? Color(hex: world.primaryColor) : Color.gray.opacity(0.3), lineWidth: 2)
            )
            .cornerRadius(12)
        }
    }
}

struct ProfileMenuItem: View {
    let icon: String
    let title: String
    let action: () -> Void
    
    var body: some View {
        Button(action: action) {
            HStack {
                Image(systemName: icon)
                    .frame(width: 24)
                    .foregroundColor(.white)
                Text(title)
                    .foregroundColor(.white)
                Spacer()
                Image(systemName: "chevron.right")
                    .foregroundColor(.gray)
            }
            .padding()
        }
    }
}

struct EditProfileView: View {
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 24) {
                Text("Edit Profile")
                    .font(.title).fontWeight(.bold)
                    .foregroundColor(.white)
                
                // Avatar
                ZStack {
                    Circle()
                        .fill(Color.red)
                        .frame(width: 100, height: 100)
                    
                    Image(systemName: "camera.fill")
                        .foregroundColor(.white)
                }
                
                // Form
                VStack(spacing: 16) {
                    TextField("Name", text: .constant(""))
                        .textFieldStyle(PlainTextFieldStyle())
                        .padding()
                        .background(Color.gray.opacity(0.2))
                        .cornerRadius(12)
                        .foregroundColor(.white)
                    
                    TextField("Email", text: .constant(""))
                        .textFieldStyle(PlainTextFieldStyle())
                        .padding()
                        .background(Color.gray.opacity(0.2))
                        .cornerRadius(12)
                        .foregroundColor(.white)
                }
                .padding(.horizontal)
                
                Button(action: {}) {
                    Text("Save Changes")
                        .fontWeight(.bold)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.red)
                        .foregroundColor(.white)
                        .cornerRadius(12)
                }
                .padding(.horizontal)
                
                Spacer()
            }
            .padding(.top, 40)
        }
        .navigationTitle("Edit Profile")
        .navigationBarTitleDisplayMode(.inline)
    }
}
