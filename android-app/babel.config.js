module.exports = {
  presets: ["module:@react-native/babel-preset"],
  plugins: [
    ["module-resolver", {
      root: ["./src"],
      extensions: [".ts", ".tsx", ".js", ".jsx"],
      alias: {
        "@": "./src",
        "@design": "../shared-design-system/src",
        "@brand": "../shared-brand",
        "@shared": "../shared",
      },
    }],
    "react-native-reanimated/plugin",
  ],
};
