import PageHeader from '@/components/PageHeader'
import { CitationCounter } from '@/components/CitationPanel'
import PublicationList from '@/components/PublicationList'
import data from '@/data/publications.json'
import citations from '@/data/citations.json'

export const metadata = { title: 'Publications' }

// Counts come from Google Scholar (scripts/update-citations.mjs), keyed by link, or title if there is none.
const sections = data.papers.map((s) => ({
  ...s,
  items: s.items.map((e) => ({ ...e, citations: citations.counts[e.url || e.title] })),
}))

export default function ResearchPublicationsPage() {
  return (
    <>
      <PageHeader eyebrow="Research" title="Publications" aside={<CitationCounter />} />
      <div className="max-w-site mx-auto px-6 py-16">
        <PublicationList sections={sections} />
      </div>
    </>
  )
}
