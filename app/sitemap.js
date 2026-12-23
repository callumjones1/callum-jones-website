import { readdirSync } from 'node:fs'
import path from 'node:path'
import site from '@/data/site.json'

export const dynamic = 'force-static'

// Lists every page.js under app/, so new pages are included automatically.
export default function sitemap() {
  return readdirSync(path.join(process.cwd(), 'app'), { recursive: true })
    .map((file) => file.split(path.sep).join('/'))
    .filter((file) => file === 'page.js' || file.endsWith('/page.js'))
    .sort()
    .map((file) => ({ url: `${site.url}/${file.slice(0, -'page.js'.length)}` }))
}
