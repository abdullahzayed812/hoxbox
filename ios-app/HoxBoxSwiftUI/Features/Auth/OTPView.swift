import SwiftUI

struct OTPView: View {
    @State private var otp: [String] = ["", "", "", "", "", ""]
    @FocusState private var focusedField: Int?
    @Environment(\.dismiss) private var dismiss
    
    var body: some View {
        ZStack {
            Color.black.ignoresSafeArea()
            
            VStack(spacing: 32) {
                // Back button
                HStack {
                    Button(action: { dismiss() }) {
                        Image(systemName: "chevron.left")
                            .foregroundColor(.white)
                    }
                    Spacer()
                }
                
                Spacer()
                
                Image(systemName: "lock.shield.fill")
                    .font(.system(size: 60))
                    .foregroundColor(.red)
                
                Text("Verify Your Email")
                    .font(.title).fontWeight(.bold)
                    .foregroundColor(.white)
                
                Text("Enter the 6-digit code we sent to your email")
                    .font(.body)
                    .foregroundColor(.gray)
                    .multilineTextAlignment(.center)
                
                // OTP Fields
                HStack(spacing: 12) {
                    ForEach(0..<6, id: \.self) { index in
                        TextField("", text: $otp[index])
                            .keyboardType(.numberPad)
                            .multilineTextAlignment(.center)
                            .frame(width: 50, height: 56)
                            .background(Color.gray.opacity(0.2))
                            .cornerRadius(12)
                            .foregroundColor(.white)
                            .font(.title2)
                            .focused($focusedField, equals: index)
                            .onChange(of: otp[index]) { newValue in
                                if newValue.count >= 1 && index < 5 {
                                    focusedField = index + 1
                                }
                                // Auto-verify when all filled
                                if otp.allSatisfy({ $0.count == 1 }) {
                                    verifyOTP()
                                }
                            }
                    }
                }
                .padding(.horizontal)
                
                Button(action: verifyOTP) {
                    Text("Verify")
                        .fontWeight(.bold)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.red)
                        .foregroundColor(.white)
                        .cornerRadius(12)
                }
                .padding(.horizontal)
                
                HStack {
                    Text("Didn't receive code?")
                        .foregroundColor(.gray)
                    Button(action: resendCode) {
                        Text("Resend")
                            .foregroundColor(.red)
                    }
                }
                
                Spacer()
            }
            .padding(24)
        }
        .onAppear {
            focusedField = 0
        }
    }
    
    private func verifyOTP() {
        let code = otp.joined()
        if code.count == 6 {
            // Verify OTP - navigate to home
            UserService.shared.guestLogin()
        }
    }
    
    private func resendCode() {
        // Resend OTP logic
    }
}