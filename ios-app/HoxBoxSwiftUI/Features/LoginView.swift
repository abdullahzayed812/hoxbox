import SwiftUI

struct LoginView: View {
    @EnvironmentObject var userService: UserService
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 24) {
                Image(systemName: "play.tv.fill").font(.system(size: 60)).foregroundColor(.red)
                Text("HOXBOX").font(.largeTitle).fontWeight(.bold).foregroundColor(.white)
                
                Button(action: { userService.guestLogin() }) {
                    Text("Login").fontWeight(.bold).frame(maxWidth: .infinity).padding().background(Color.red).foregroundColor(.white).cornerRadius(12)
                }
                
                Button(action: { userService.guestLogin() }) {
                    Text("Continue as Guest").foregroundColor(.gray)
                }
            }
            .padding(24)
        }
    }
}
