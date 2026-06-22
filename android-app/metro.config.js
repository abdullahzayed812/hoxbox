const { getDefaultConfig, mergeConfig } = require("@react-native/metro-config");
const path = require("path");

const config = {
  watchFolders: [
    path.resolve(__dirname, "../shared-design-system"),
    path.resolve(__dirname, "../shared-assets"),
    path.resolve(__dirname, "../shared-brand"),
  ],
  resolver: {
    extraNodeModules: {
      "@design": path.resolve(__dirname, "../shared-design-system/src"),
      "@brand":  path.resolve(__dirname, "../shared-brand"),
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
