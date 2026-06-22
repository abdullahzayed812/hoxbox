import Foundation
import Combine

class UserService: ObservableObject {
    static let shared = UserService()
    
    @Published var currentUser: User?
    @Published var isAuthenticated = false
    
    private init() {
        if let data = UserDefaults.standard.data(forKey: "current_user"),
           let user = try? JSONDecoder().decode(User.self, from: data) {
            self.currentUser = user
            self.isAuthenticated = true
        }
    }
    
    func guestLogin() {
        let guest = User(id: "guest", name: "Guest", email: "guest@hoxbox.com", coins: 100, world: .classic, watchedHours: 0, favorites: 0)
        currentUser = guest
        isAuthenticated = true
    }
    
    func logout() {
        currentUser = nil
        isAuthenticated = false
    }
    
    func switchWorld(_ world: WorldType) {
        currentUser?.world = world
    }
}
