import SwiftUI

struct LoginView: View {
    @State private var email = ""
    @State private var password = ""
    @State private var isLoading = false
    @EnvironmentObject var userService: UserService
    
    var body: some View {
        ZStack {
            LinearGradient(colors: [Color.black, Color(red: 0.1, green: 0.03, blue: 0.16)], startPoint: .topLeading, endPoint: .bottomTrailing)
                .ignoresSafeArea()
            
            VStack(spacing: 24) {
                Spacer()
                
                Image(systemName: "play.tv.fill")
                    .font(.system(size: 60))
                    .foregroundColor(.red)
                
                Text("HOXBOX")
                    .font(.largeTitle).fontWeight(.black)
                    .foregroundColor(.white)
                
                Text("Welcome back")
                    .font(.title3)
                    .foregroundColor(.gray)
                
                Spacer()
                
                CinematicCard(accent: .red) {
                    VStack(spacing: 16) {
                        TextField("Email", text: $email)
                            .textFieldStyle(PlainTextFieldStyle())
                            .padding()
                            .background(Color.gray.opacity(0.15))
                            .cornerRadius(12)
                            .foregroundColor(.white)
                            .autocapitalization(.none)
                            .keyboardType(.emailAddress)
                        
                        SecureField("Password", text: $password)
                            .textFieldStyle(PlainTextFieldStyle())
                            .padding()
                            .background(Color.gray.opacity(0.15))
                            .cornerRadius(12)
                            .foregroundColor(.white)
                        
                        Button(action: login) {
                            if isLoading {
                                ProgressView()
                                    .progressViewStyle(CircularProgressViewStyle(tint: .white))
                            } else {
                                Text("Login")
                                    .fontWeight(.bold)
                            }
                        }
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.red)
                        .foregroundColor(.white)
                        .cornerRadius(12)
                        .disabled(email.isEmpty || password.isEmpty || isLoading)
                        
                        Button(action: {}) {
                            Text("Forgot Password?")
                                .foregroundColor(.gray)
                        }
                        
                        NavigationLink(destination: RegisterView()) {
                            Text("Don't have an account? ")
                                .foregroundColor(.gray) +
                            Text("Register")
                                .foregroundColor(.red)
                        }
                        
                        Button(action: { userService.guestLogin() }) {
                            Text("Continue as Guest")
                                .foregroundColor(.gray)
                        }
                    }
                }
                
                Spacer()
            }
            .padding(24)
        }
    }
    
    private func login() {
        isLoading = true
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.2) {
            isLoading = false
            userService.guestLogin()
        }
    }
}
