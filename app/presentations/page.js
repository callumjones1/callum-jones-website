import PageHeader from '@/components/PageHeader'
import EntryList from '@/components/EntryList'
import entries from '@/data/presentations.json'

export const metadata = { title: 'Presentations' }

export default function PresentationsPage() {
  return (
    <>
      <PageHeader eyebrow="Research" title="Presentations" />
      <div className="max-w-site mx-auto px-6 py-16">
        <EntryList entries={entries} />
      </div>
    </>
  )
}
