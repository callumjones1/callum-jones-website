import PageHeader from '@/components/PageHeader'
import EntryList from '@/components/EntryList'
import data from '@/data/projects.json'

export const metadata = { title: 'Past Projects' }

export default function PastProjectsPage() {
  return (
    <>
      <PageHeader eyebrow="Projects" title="Past Projects" />
      <div className="max-w-site mx-auto px-6 py-16">
        <EntryList entries={data.past} showLogos />
      </div>
    </>
  )
}
