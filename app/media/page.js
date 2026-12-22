import PageHeader from '@/components/PageHeader'
import EntryList from '@/components/EntryList'
import entries from '@/data/media.json'

export const metadata = { title: 'Media' }

export default function MediaPage() {
  return (
    <>
      <PageHeader title="Media" />
      <div className="max-w-site mx-auto px-6 py-16">
        <EntryList entries={entries} />
      </div>
    </>
  )
}
