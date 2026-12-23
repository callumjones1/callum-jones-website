import { navItems } from '@/lib/nav'
import media from '@/data/media.json'
import nidg from '@/data/nidg.json'
import nipg from '@/data/nipg.json'
import omcg from '@/data/omcg.json'
import pathways from '@/data/pathways.json'
import phd from '@/data/phd.json'
import presentations from '@/data/presentations.json'
import projects from '@/data/projects.json'
import publications from '@/data/publications.json'
import ransomware from '@/data/ransomware.json'
import resume from '@/data/resume.json'
import services from '@/data/services.json'
import site from '@/data/site.json'
import themes from '@/data/themes.json'

// Everything the site search covers, read from the same data files as the pages.
// Each result: { group, title, detail, url, words }. `words` is searched but not shown.
const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*/g, '')
const join = (...parts) => plain(parts.flat().filter(Boolean).join(' · '))

// An entry without its own link goes to the page that lists it.
const entry = (group, page) => (e) => ({
  group,
  title: plain(e.title),
  detail: join(e.authors, e.venue, e.year),
  url: e.url || page,
  words: join(e.type, e.description, themes.filter((t) => e.themes?.includes(t.id)).flatMap((t) => [t.id, t.label])),
})

const projectPages = { '/projects/nipg': nipg, '/projects/nidg': nidg, '/projects/omcg': omcg, '/projects/phd': phd, '/projects/ransomware': ransomware, '/projects/pathways': pathways }

const pageText = (p) => [p.title, p.subtitle, p.overview, p.details.map((d) => d.value), p.updates.map((u) => [u.title, u.text])].flat(2)

export function searchIndex() {
  const pages = navItems.flatMap((item) => [item, ...(item.children ?? [])])
  const pageWords = { '/about': site.bio, '/contact': [site.email], '/media': site.mediaTopics }
  return [
    ...pages.map((p) => ({ group: 'Pages', title: p.label, detail: '', url: p.href, words: join(pageWords[p.href]) })),
    ...[...projects.current, ...projects.past].map((p) => {
      const result = entry('Projects', '/projects/past')(p)
      const page = projectPages[p.url]
      return page ? { ...result, words: join(result.words, p.url.split('/').pop(), pageText(page)) } : result
    }),
    ...publications.papers.flatMap((s) => s.items).map(entry('Publications', '/publications/research')),
    ...publications.commentary.map(entry('Commentary', '/publications/commentary')),
    ...presentations.map(entry('Presentations', '/presentations')),
    ...media.flatMap((s) => s.items).map(entry('Media', '/media')),
    ...resume.sections.flatMap((s) => s.items).flatMap((e) =>
      e.roles
        ? e.roles.map((r) => ({ ...entry('Resume', '/resume')(r), detail: join(e.employer, e.venue, r.year), url: '/resume' }))
        : [{ ...entry('Resume', '/resume')(e), url: '/resume' }],
    ),
    ...services.flatMap((s) => [...(s.items ?? []), ...(s.list ?? [])].map((e) => ({ ...entry('Editorial & Peer Review', '/services')(e), url: '/services', words: s.heading }))),
  ]
}
