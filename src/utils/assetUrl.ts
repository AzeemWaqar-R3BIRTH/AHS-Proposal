export function resolveAssetUrl(path: string, base = '/'): string {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}

export function assetUrl(path: string): string {
  return resolveAssetUrl(path, import.meta.env.BASE_URL || '/');
}
