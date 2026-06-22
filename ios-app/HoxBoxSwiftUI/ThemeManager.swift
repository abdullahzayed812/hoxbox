import SwiftUI

struct Theme {
    let backgroundColor: Color
    let accentColor: Color
}

class ThemeManager: ObservableObject {
    @Published var currentTheme: Theme
    
    init(world: WorldType = .classic) {
        currentTheme = Theme(
            backgroundColor: Color(hex: world.primaryColor).opacity(0.1),
            accentColor: Color(hex: world.primaryColor)
        )
    }
    
    func switchWorld(_ world: WorldType) {
        currentTheme = Theme(
            backgroundColor: Color(hex: world.primaryColor).opacity(0.1),
            accentColor: Color(hex: world.primaryColor)
        )
    }
}
