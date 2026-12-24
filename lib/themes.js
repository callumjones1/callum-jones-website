import themes from '@/data/themes.json'

// Research themes. A theme with a `parent` is a subtheme of it, and a parent includes
// everything in its subthemes.
export const mainThemes = themes.filter((t) => !t.parent)
export const subthemesOf = (id) => themes.filter((t) => t.parent === id)
export const findTheme = (id) => themes.find((t) => t.id === id)

export function inTheme(entry, id) {
  if (!id) return true
  return [id, ...subthemesOf(id).map((t) => t.id)].some((x) => entry.themes?.includes(x))
}
