import SwiftUI

struct ForgotPasswordView: View {
    @State private var email = ""
    @Environment(\.dismiss) private var dismiss
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 24) {
                Button(action: { dismiss() }) {
                    Image(systemName: "chevron.left")
                        .foregroundColor(.white)
                        .font(.title2)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                
                Spacer()
                
                Image(systemName: "lock.fill")
                    .font(.system(size: 60))
                    .foregroundColor(.red)
                
                Text("Forgot Password?")
                    .font(.title).fontWeight(.bold)
                    .foregroundColor(.white)
                
                Text("Enter your email and we'll send you a reset link.")
                    .font(.body)
                    .foregroundColor(.gray)
                    .multilineTextAlignment(.center)
                
                TextField("Email Address", text: $email)
                    .textFieldStyle(PlainTextFieldStyle())
                    .padding()
                    .background(Color.gray.opacity(0.2))
                    .cornerRadius(12)
                    .foregroundColor(.white)
                    .autocapitalization(.none)
                    .keyboardType(.emailAddress)
                
                NavigationLink(destination: OTPView()) {
                    Text("Send Reset Link")
                        .fontWeight(.bold)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.red)
                        .foregroundColor(.white)
                        .cornerRadius(12)
                }
                .disabled(email.isEmpty)
                
                Spacer()
            }
            .padding(24)
        }
    }
}

struct ResetPasswordView: View {
    @State private var password = ""
    @State private var confirmPassword = ""
    @Environment(\.dismiss) private var dismiss
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 24) {
                Button(action: { dismiss() }) {
                    Image(systemName: "chevron.left")
                        .foregroundColor(.white)
                        .font(.title2)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                
                Spacer()
                
                Image(systemName: "key.fill")
                    .font(.system(size: 60))
                    .foregroundColor(.red)
                
                Text("Reset Password")
                    .font(.title).fontWeight(.bold)
                    .foregroundColor(.white)
                
                SecureField("New Password", text: $password)
                    .textFieldStyle(PlainTextFieldStyle())
                    .padding()
                    .background(Color.gray.opacity(0.2))
                    .cornerRadius(12)
                    .foregroundColor(.white)
                
                SecureField("Confirm Password", text: $confirmPassword)
                    .textFieldStyle(PlainTextFieldStyle())
                    .padding()
                    .background(Color.gray.opacity(0.2))
                    .cornerRadius(12)
                    .foregroundColor(.white)
                
                Button(action: resetPassword) {
                    Text("Reset Password")
                        .fontWeight(.bold)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.red)
                        .foregroundColor(.white)
                        .cornerRadius(12)
                }
                .disabled(password.isEmpty || password != confirmPassword)
                
                Spacer()
            }
            .padding(24)
        }
    }
    
    private func resetPassword() {
        // Reset password logic
        dismiss()
    }
}

struct AuthSuccessView: View {
    @State private var scale: CGFloat = 1.0
    @State private var navigateToHome = false
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 32) {
                Spacer()
                
                // Success Icon
                ZStack {
                    Circle()
                        .fill(Color.green.opacity(0.2))
                        .frame(width: 150, height: 150)
                    
                    Image(systemName: "checkmark.circle.fill")
                        .font(.system(size: 100))
                        .foregroundColor(.green)
                        .scaleEffect(scale)
                }
                
                Text("You're In!")
                    .font(.largeTitle).fontWeight(.black)
                    .foregroundColor(.white)
                
                Text("Welcome to HOXBOX. Redirecting to your feed...")
                    .font(.body)
                    .foregroundColor(.gray)
                    .multilineTextAlignment(.center)
                
                // Progress Bar
                ProgressView(value: 0.6)
                    .progressViewStyle(LinearProgressViewStyle(tint: .green))
                    .frame(width: 200)
                    .padding(.top, 32)
                
                Spacer()
            }
            .padding(24)
        }
        .onAppear {
            withAnimation(.easeInOut(duration: 1).repeatForever(autoreverses: true)) {
                scale = 1.1
            }
            // Auto-navigate after 2.5 seconds
            DispatchQueue.main.asyncAfter(deadline: .now() + 2.5) {
                UserService.shared.guestLogin()
            }
        }
    }
}