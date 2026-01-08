// metro.config.js
// IMPORTANT: Don't overwrite Expo's default assetExts.
// Overwriting is what broke .ttf (SpaceMono / FontAwesome) resolution.

const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Allow loading 3D assets like .glb/.gltf in addition to Expo defaults.
config.resolver.assetExts = Array.from(
  new Set([...(config.resolver.assetExts || []), "glb", "gltf"])
);

// Keep common source extensions; Expo defaults already include these,
// but we can ensure cjs/mjs are present.
config.resolver.sourceExts = Array.from(
  new Set([...(config.resolver.sourceExts || []), "cjs", "mjs"])
);

module.exports = config;