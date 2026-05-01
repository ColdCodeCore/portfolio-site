function buildPublicAssetPath(folder, filename) {
  return `/${folder}/${encodeURIComponent(filename)}`;
}

export function getBackgroundAssetPath(filename) {
  return buildPublicAssetPath("assets", filename);
}

export function getTransparentIconPath(filename) {
  return buildPublicAssetPath("assets-transparent", filename);
}
