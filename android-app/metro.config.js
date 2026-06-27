const { getDefaultConfig, mergeConfig } = require("@react-native/metro-config");
const path = require("path");

const config = {
  watchFolders: [
    path.resolve(__dirname, "../shared-design-system"),
    path.resolve(__dirname, "../shared-assets"),
    path.resolve(__dirname, "../shared-brand"),
    path.resolve(__dirname, "../shared"),
  ],
  resolver: {
    nodeModulesPaths: [path.resolve(__dirname, "node_modules")],
    extraNodeModules: {
      "@design": path.resolve(__dirname, "../shared-design-system/src"),
      "@brand":  path.resolve(__dirname, "../shared-brand"),
    },
    resolveRequest: (context, moduleName, platform) => {
      if (moduleName.startsWith("@shared/")) {
        const subpath = moduleName.slice("@shared/".length);
        return context.resolveRequest(
          context,
          path.resolve(__dirname, "../shared", subpath),
          platform
        );
      }
      return context.resolveRequest(context, moduleName, platform);
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
