import data from '@/data/publications.json'
import themes from '@/data/themes.json'
import { inTheme } from '@/lib/themes'
import { CoverPanel, findCover } from '@/components/Cover'
import ThemeTabs from '@/components/ThemeTabs'

// The newest papers, chapters, preprints and reports, read from data/publications.json and
// sorted by `date` (YYYY-MM-DD or YYYY-MM). Themes marked `homepage: true` in data/themes.json
// get a tab showing the newest in that theme.
const COUNT = 9

// Articles and preprints are labelled by section; everything else carries its own `type`.
const SECTION_TYPES = { 'Journal articles': 'Paper', Preprints: 'Preprint' }

const recent = data.papers
  .flatMap((section) => section.items.map((e) => ({ ...e, type: e.type || SECTION_TYPES[section.heading] })))
  .filter((e) => e.date && e.url)
  .sort((a, b) => b.date.localeCompare(a.date))

const tabs = [{ id: '', label: 'Latest' }, ...themes.filter((t) => t.homepage)]

function formatDate(date) {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d || 1)).toLocaleDateString('en-AU', {
    ...(d ? { day: 'numeric' } : {}),
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export default function RecentPublications() {
  return (
    <section>
      <div className="max-w-site mx-auto px-6 py-12 md:py-16">
        <ThemeTabs
          title="Recent research"
          tabs={tabs.map(({ id, label }) => ({
            id,
            label,
            content: <Cards entries={recent.filter((e) => inTheme(e, id)).slice(0, COUNT)} />,
          }))}
        />
      </div>
    </section>
  )
}

function Cards({ entries }) {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {entries.map((e) => {
        const cover = findCover(e)
        return (
          <li key={e.url}>
            <a
              href={e.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col bg-white border border-rule hover:border-ink transition-colors"
            >
              <div className="relative h-36 overflow-hidden border-b border-rule bg-white">
                <CoverPanel cover={cover} />
              </div>
              <div className="px-5 py-4">
                <p className="text-[0.7rem] text-muted mb-1.5">
                  <span className="font-semibold uppercase tracking-wider text-ink-soft">{e.type}</span>
                  <span className="ml-2 whitespace-nowrap">{formatDate(e.date)}</span>
                </p>
                <h3 className="text-base font-semibold leading-snug line-clamp-3 group-hover:underline underline-offset-4">{e.title}</h3>
                <p className="text-[0.8125rem] leading-normal text-muted mt-1.5 line-clamp-2">{e.authors}</p>
                <p className="text-[0.8125rem] leading-normal italic text-muted mt-0.5">{cover.name}</p>
              </div>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
