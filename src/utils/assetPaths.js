function buildPublicAssetPath(folder, filename) {
  const baseUrl = import.meta.env.BASE_URL || "/";
  const normalizedBaseUrl = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;

  return `${normalizedBaseUrl}${folder}/${encodeURIComponent(filename)}`;
}

export function getBackgroundAssetPath(filename) {
  return buildPublicAssetPath("assets", filename);
}

export function getTransparentIconPath(filename) {
  return buildPublicAssetPath("assets-transparent", filename);
}
