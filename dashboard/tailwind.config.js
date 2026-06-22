/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg:      { DEFAULT: "#0a0a0a", surface: "#111", elevated: "#1a1a1a" },
        accent:  { DEFAULT: "#E50914", dim: "#E5091422", glow: "#E5091460" },
        classic: "#E50914",
        boy:     "#00BFFF",
        girl:    "#FFD700",
        femboy:  "#FF69B4",
        glass:   "rgba(255,255,255,0.06)",
        border:  "rgba(255,255,255,0.10)",
      },
      fontFamily: { sans: ["Inter","sans-serif"], display: ["Arial Black","Impact","sans-serif"] },
      backgroundImage: {
        "gradient-dark": "linear-gradient(135deg, #1a0000, #0a0a0a)",
      },
      animation: {
        shimmer: "shimmer 2s linear infinite",
        pulse:   "pulse 2s cubic-bezier(0.4,0,0.6,1) infinite",
        float:   "float 3s ease-in-out infinite",
        glow:    "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
        float:   { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        glow:    { "0%": { boxShadow: "0 0 5px #E50914" }, "100%": { boxShadow: "0 0 20px #E50914, 0 0 40px #E5091440" } },
      },
    },
  },
  plugins: [],
};
