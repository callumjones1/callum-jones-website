import PageHeader from '@/components/PageHeader'
import EntryList from '@/components/EntryList'
import data from '@/data/publications.json'

export const metadata = { title: 'Publications' }

export default function ResearchPublicationsPage() {
  return (
    <>
      <PageHeader eyebrow="Research" title="Publications" />
      <div className="max-w-site mx-auto px-6 py-16">
        <div className="space-y-14">
          {data.papers.map((s) => (
            <section key={s.heading}>
              <h2 className="type-h2 mb-6">{s.heading}</h2>
              <EntryList entries={s.items} showCovers />
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
