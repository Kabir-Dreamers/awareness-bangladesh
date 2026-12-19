const bundledImages = import.meta.glob<string>(
  '/src/assets/images/*.{jpg,jpeg,png,webp,svg,JPG,JPEG,PNG,WEBP}',
  {
    eager: true,
    import: 'default',
  }
);

export function resolveAssetUrl(src: string): string {
  if (!src) return src;
  if (/^(https?:|data:|blob:)/i.test(src)) {
    return src;
  }

  const normalized = src.startsWith('/') ? src : `/${src}`;
  const exactMatch = bundledImages[normalized];
  if (exactMatch) {
    return exactMatch;
  }

  const fileName = normalized.split('/').pop();
  if (fileName) {
    const fallbackKey = Object.keys(bundledImages).find((key) =>
      key.endsWith(`/${fileName}`)
    );
    if (fallbackKey) {
      return bundledImages[fallbackKey];
    }
  }

  return src;
}
