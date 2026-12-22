import PageHeader from '@/components/PageHeader'
import EntryList from '@/components/EntryList'
import entries from '@/data/services.json'

export const metadata = { title: 'Services' }

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Services" />
      <div className="max-w-site mx-auto px-6 py-16">
        <EntryList entries={entries} />
      </div>
    </>
  )
}
