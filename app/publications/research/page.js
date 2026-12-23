import PageHeader from '@/components/PageHeader'
import PublicationList from '@/components/PublicationList'
import data from '@/data/publications.json'
import citations from '@/data/citations.json'
import site from '@/data/site.json'

export const metadata = { title: 'Publications' }

// Counts come from Google Scholar (scripts/update-citations.mjs), keyed by link, or title if there is none.
const sections = data.papers.map((s) => ({
  ...s,
  items: s.items.map((e) => ({ ...e, citations: citations.counts[e.url || e.title] })),
}))
const updated = new Date(citations.updated).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const scholar = site.links.find((l) => l.icon === 'scholar').url

export default function ResearchPublicationsPage() {
  return (
    <>
      <PageHeader eyebrow="Research" title="Publications" />
      <div className="max-w-site mx-auto px-6 py-16">
        <PublicationList sections={sections} />
        <p className="type-small text-muted mt-10">
          Citation counts from{' '}
          <a href={scholar} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">Google Scholar</a>, updated {updated}.
        </p>
      </div>
    </>
  )
}
