/**
 * HOXBOX - Reset Password View
 * iOS SwiftUI Implementation
 */

import SwiftUI

struct ResetPasswordView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var newPassword = ""
    @State private var confirmPassword = ""
    @State private var showPassword = false
    @State private var isLoading = false
    @State private var errorMessage = ""
    
    let email: String
    let code: String
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 0) {
                // Header
                HStack {
                    Button(action: { dismiss() }) {
                        Image(systemName: "chevron.left")
                            .font(.title2)
                            .foregroundColor(.white)
                    }
                    
                    Spacer()
                }
                .padding()
                
                ScrollView {
                    VStack(spacing: 24) {
                        // Icon
                        ZStack {
                            Circle()
                                .fill(Color.blue.opacity(0.2))
                                .frame(width: 80, height: 80)
                            
                            Text("🔑")
                                .font(.system(size: 40))
                        }
                        .padding(.top, 20)
                        
                        // Title
                        Text("Reset Password")
                            .font(.title)
                            .fontWeight(.bold)
                            .foregroundColor(.white)
                        
                        Text("Enter your new password below")
                            .font(.subheadline)
                            .foregroundColor(.gray)
                        
                        // Email Info
                        VStack(spacing: 4) {
                            Text("Resetting password for:")
                                .font(.caption)
                                .foregroundColor(.gray)
                            
                            Text(email)
                                .font(.subheadline)
                                .fontWeight(.semibold)
                                .foregroundColor(.white)
                        }
                        .padding()
                        .frame(maxWidth: .infinity)
                        .background(Color.gray.opacity(0.2))
                        .cornerRadius(12)
                        .padding(.horizontal)
                        
                        // Form
                        VStack(spacing: 16) {
                            // New Password
                            VStack(alignment: .leading, spacing: 8) {
                                Text("New Password")
                                    .font(.subheadline)
                                    .fontWeight(.semibold)
                                    .foregroundColor(.white)
                                
                                HStack {
                                    if showPassword {
                                        TextField("Enter new password", text: $newPassword)
                                            .foregroundColor(.white)
                                    } else {
                                        SecureField("Enter new password", text: $newPassword)
                                            .foregroundColor(.white)
                                    }
                                    
                                    Button(action: { showPassword.toggle() }) {
                                        Text(showPassword ? "HIDE" : "SHOW")
                                            .font(.caption)
                                            .fontWeight(.semibold)
                                            .foregroundColor(.blue)
                                    }
                                }
                                .padding()
                                .background(Color.gray.opacity(0.2))
                                .cornerRadius(12)
                            }
                            
                            // Confirm Password
                            VStack(alignment: .leading, spacing: 8) {
                                Text("Confirm Password")
                                    .font(.subheadline)
                                    .fontWeight(.semibold)
                                    .foregroundColor(.white)
                                
                                SecureField("Confirm new password", text: $confirmPassword)
                                    .foregroundColor(.white)
                                    .padding()
                                    .background(Color.gray.opacity(0.2))
                                    .cornerRadius(12)
                            }
                            
                            // Requirements
                            VStack(alignment: .leading, spacing: 4) {
                                RequirementRow(text: "At least 8 characters", met: newPassword.count >= 8)
                                RequirementRow(text: "Contains a number", met: newPassword.contains(where: { $0.isNumber }))
                                RequirementRow(text: "Contains uppercase letter", met: newPassword.contains(where: { $0.isUppercase }))
                            }
                            .padding(.horizontal, 8)
                            
                            // Error Message
                            if !errorMessage.isEmpty {
                                Text(errorMessage)
                                    .font(.caption)
                                    .foregroundColor(.red)
                                    .padding(.horizontal)
                            }
                            
                            // Reset Button
                            Button(action: handleReset) {
                                HStack {
                                    if isLoading {
                                        ProgressView()
                                            .progressViewStyle(CircularProgressViewStyle(tint: .white))
                                    } else {
                                        Text("Reset Password")
                                            .fontWeight(.bold)
                                    }
                                }
                                .frame(maxWidth: .infinity)
                                .padding()
                                .background(Color.blue)
                                .foregroundColor(.white)
                                .cornerRadius(12)
                            }
                            .disabled(isLoading || !isValid)
                        }
                        .padding(.horizontal)
                    }
                }
                
                // Back to Login
                Button(action: { dismiss() }) {
                    HStack {
                        Text("Remember password? ")
                            .foregroundColor(.gray)
                        Text("Sign In")
                            .fontWeight(.semibold)
                            .foregroundColor(.blue)
                    }
                    .font(.subheadline)
                }
                .padding(.vertical, 20)
            }
        }
    }
    
    private var isValid: Bool {
        newPassword.count >= 8 &&
        newPassword == confirmPassword &&
        newPassword.contains(where: { $0.isNumber }) &&
        newPassword.contains(where: { $0.isUppercase })
    }
    
    private func handleReset() {
        guard newPassword == confirmPassword else {
            errorMessage = "Passwords do not match"
            return
        }
        
        isLoading = true
        
        // Simulate API call
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) {
            isLoading = false
            // Success - navigate to login
            dismiss()
        }
    }
}

struct RequirementRow: View {
    let text: String
    let met: Bool
    
    var body: some View {
        HStack(spacing: 8) {
            Image(systemName: met ? "checkmark.circle.fill" : "circle")
                .foregroundColor(met ? .green : .gray)
                .font(.caption)
            
            Text(text)
                .font(.caption)
                .foregroundColor(met ? .green : .gray)
        }
    }
}

#Preview {
    ResetPasswordView(email: "test@example.com", code: "123456")
}