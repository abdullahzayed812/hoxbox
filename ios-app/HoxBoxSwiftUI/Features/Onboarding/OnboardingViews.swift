import SwiftUI

struct WelcomeView: View {
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 32) {
                Spacer()
                
                Image(systemName: "play.tv.fill")
                    .font(.system(size: 80))
                    .foregroundColor(.red)
                
                Text("HOXBOX")
                    .font(.system(size: 36, weight: .black))
                    .foregroundColor(.white)
                
                Text("Your World, Your Stories")
                    .font(.title2)
                    .foregroundColor(.gray)
                
                Spacer()
                
                NavigationLink(destination: WorldIntroView()) {
                    Text("Get Started")
                        .fontWeight(.bold)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.red)
                        .foregroundColor(.white)
                        .cornerRadius(12)
                }
                .padding(.horizontal)
                
                NavigationLink(destination: LoginView()) {
                    HStack {
                        Text("Already have an account?")
                            .foregroundColor(.gray)
                        Text("Login")
                            .foregroundColor(.red)
                    }
                }
            }
            .padding(24)
        }
    }
}

struct WorldIntroView: View {
    @State private var selectedIndex = 0
    
    let worlds = [
        ("Classic", "#FF1744", "tv.fill", "The original streaming experience with smooth transitions"),
        ("Boy", "#FFEA00", "bolt.fill", "Dynamic anime world with bold colors and energy"),
        ("Girl", "#FF9ECB", "heart.fill", "Elegant stories with soft, romantic themes"),
        ("Femboy", "#E53935", "sparkles", "Neon-infused world with unique characters")
    ]
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 32) {
                Text("Choose Your World")
                    .font(.title).fontWeight(.bold)
                    .foregroundColor(.white)
                
                TabView(selection: $selectedIndex) {
                    ForEach(0..<worlds.count, id: \.self) { index in
                        let world = worlds[index]
                        VStack(spacing: 24) {
                            ZStack {
                                Circle()
                                    .fill(Color(hex: world.1).opacity(0.2))
                                    .frame(width: 200, height: 200)
                                
                                Image(systemName: world.2)
                                    .font(.system(size: 80))
                                    .foregroundColor(Color(hex: world.1))
                            }
                            
                            Text(world.0)
                                .font(.title).fontWeight(.bold)
                                .foregroundColor(.white)
                            
                            Text(world.3)
                                .font(.body)
                                .foregroundColor(.gray)
                                .multilineTextAlignment(.center)
                        }
                        .tag(index)
                    }
                }
                .tabViewStyle(PageTabViewStyle())
                .frame(height: 400)
                
                HStack(spacing: 8) {
                    ForEach(0..<worlds.count, id: \.self) { index in
                        Circle()
                            .fill(selectedIndex == index ? Color.red : Color.gray)
                            .frame(width: 8, height: 8)
                    }
                }
                
                Spacer()
                
                Button(action: {}) {
                    NavigationLink(destination: Intro1View()) {
                        Text("Continue")
                            .fontWeight(.bold)
                            .frame(maxWidth: .infinity)
                            .padding()
                            .background(Color.red)
                            .foregroundColor(.white)
                            .cornerRadius(12)
                    }
                }
                .padding(.horizontal)
            }
            .padding(24)
        }
    }
}

struct Intro1View: View {
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 32) {
                Spacer()
                
                Image(systemName: "play.rectangle.fill")
                    .font(.system(size: 100))
                    .foregroundColor(.red)
                
                Text("Unlimited Entertainment")
                    .font(.title).fontWeight(.bold)
                    .foregroundColor(.white)
                
                Text("Stream thousands of series, anime, and movies in one app. No limits, no interruptions.")
                    .font(.body)
                    .foregroundColor(.gray)
                    .multilineTextAlignment(.center)
                    .padding(.horizontal)
                
                Spacer()
                
                HStack(spacing: 16) {
                    ForEach(1...3, id: \.self) { num in
                        Circle()
                            .fill(num == 1 ? Color.red : Color.gray)
                            .frame(width: 10, height: 10)
                    }
                }
                
                NavigationLink(destination: Intro2View()) {
                    Text("Next")
                        .fontWeight(.bold)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.red)
                        .foregroundColor(.white)
                        .cornerRadius(12)
                }
                .padding(.horizontal)
            }
            .padding(24)
        }
    }
}

struct Intro2View: View {
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 32) {
                Spacer()
                
                Image(systemName: "sparkles")
                    .font(.system(size: 100))
                    .foregroundColor(.yellow)
                
                Text("Earn Rewards")
                    .font(.title).fontWeight(.bold)
                    .foregroundColor(.white)
                
                Text("Watch content to earn free coins. Use them to unlock exclusive items in the store!")
                    .font(.body)
                    .foregroundColor(.gray)
                    .multilineTextAlignment(.center)
                    .padding(.horizontal)
                
                Spacer()
                
                HStack(spacing: 16) {
                    ForEach(1...3, id: \.self) { num in
                        Circle()
                            .fill(num == 2 ? Color.yellow : Color.gray)
                            .frame(width: 10, height: 10)
                    }
                }
                
                NavigationLink(destination: Intro3View()) {
                    Text("Next")
                        .fontWeight(.bold)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.yellow)
                        .foregroundColor(.black)
                        .cornerRadius(12)
                }
                .padding(.horizontal)
            }
            .padding(24)
        }
    }
}

struct Intro3View: View {
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 32) {
                Spacer()
                
                Image(systemName: "person.3.fill")
                    .font(.system(size: 100))
                    .foregroundColor(.purple)
                
                Text("Join the Community")
                    .font(.title).fontWeight(.bold)
                    .foregroundColor(.white)
                
                Text("Connect with other viewers, share recommendations, and enjoy together.")
                    .font(.body)
                    .foregroundColor(.gray)
                    .multilineTextAlignment(.center)
                    .padding(.horizontal)
                
                Spacer()
                
                HStack(spacing: 16) {
                    ForEach(1...3, id: \.self) { num in
                        Circle()
                            .fill(num == 3 ? Color.purple : Color.gray)
                            .frame(width: 10, height: 10)
                    }
                }
                
                NavigationLink(destination: CharacterIntroView()) {
                    Text("Continue")
                        .fontWeight(.bold)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.purple)
                        .foregroundColor(.white)
                        .cornerRadius(12)
                }
                .padding(.horizontal)
            }
            .padding(24)
        }
    }
}

struct CharacterIntroView: View {
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 32) {
                Text("Your Companion")
                    .font(.title).fontWeight(.bold)
                    .foregroundColor(.white)
                
                ZStack {
                    Circle()
                        .fill(Color.red.opacity(0.2))
                        .frame(width: 200, height: 200)
                    
                    Image(systemName: "person.fill")
                        .font(.system(size: 80))
                        .foregroundColor(.red)
                }
                
                Text("Your character will be with you throughout your journey!")
                    .font(.body)
                    .foregroundColor(.gray)
                    .multilineTextAlignment(.center)
                    .padding(.horizontal)
                
                Spacer()
                
                NavigationLink(destination: HomeView()) {
                    Text("Start Watching")
                        .fontWeight(.bold)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.red)
                        .foregroundColor(.white)
                        .cornerRadius(12)
                }
                .padding(.horizontal)
            }
            .padding(24)
        }
    }
}
