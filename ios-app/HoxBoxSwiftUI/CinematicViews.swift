import SwiftUI

struct CinematicCard<Content: View>: View {
    let accent: Color
    let content: Content

    init(accent: Color = Color.red, @ViewBuilder content: () -> Content) {
        self.accent = accent
        self.content = content()
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            content
        }
            .padding(24)
        .background(.ultraThinMaterial)
        .background(
            RoundedRectangle(cornerRadius: 28, style: .continuous)
                .fill(Color.white.opacity(0.05))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 28, style: .continuous)
                .stroke(accent.opacity(0.26), lineWidth: 1)
        )
        .shadow(color: accent.opacity(0.25), radius: 30, x: 0, y: 18)
    }
}

struct CinematicSectionTitle: View {
    let title: String
    let subtitle: String

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(title)
                .font(.largeTitle)
                .fontWeight(.black)
                .foregroundColor(.white)
                .shadow(color: .black.opacity(0.4), radius: 10, x: 0, y: 4)

            Text(subtitle)
                .foregroundColor(.white.opacity(0.7))
                .font(.subheadline)
                .lineLimit(3)
        }
        .padding(.horizontal)
    }
}

struct CinematicButton: View {
    let title: String
    let accent: Color
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            Text(title)
                .font(.headline)
                .fontWeight(.black)
                .padding(.vertical, 16)
                .frame(maxWidth: .infinity)
                .background(
                    LinearGradient(
                        colors: [accent, accent.opacity(0.85)],
                        startPoint: .leading,
                        endPoint: .trailing
                    )
                )
                .foregroundColor(.white)
                .cornerRadius(20)
                .shadow(color: accent.opacity(0.35), radius: 24, x: 0, y: 14)
        }
        .buttonStyle(PlainButtonStyle())
    }
}

extension View {
    func placeholder<Content: View>(when shouldShow: Bool,
                                    alignment: Alignment = .leading,
                                    @ViewBuilder placeholder: () -> Content) -> some View {
        ZStack(alignment: alignment) {
            placeholder().opacity(shouldShow ? 1 : 0)
            self
        }
    }
}
