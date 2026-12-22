// Path prefix the site is served under. The deploy workflow sets this from the
// repo's GitHub Pages settings: '/callum-jones-website' on github.io, '' on a
// custom domain. Local dev has no prefix.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || ''

export function assetUrl(path) {
  if (!path || path.startsWith('http://') || path.startsWith('https://')) return path
  return `${BASE_PATH}${path}`
}
