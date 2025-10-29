// Build a responsive srcSet for Unsplash images
export function buildUnsplashSrcs(baseUrl, widths = [640, 960, 1280, 1600], params = 'auto=format&fit=crop&q=80') {
  const src = `${baseUrl}?${params}&w=1200`
  const srcSet = widths.map(w => `${baseUrl}?${params}&w=${w} ${w}w`).join(', ')
  return { src, srcSet }
}
