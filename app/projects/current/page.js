import PageHeader from '@/components/PageHeader'
import EntryList from '@/components/EntryList'
import data from '@/data/projects.json'

export const metadata = { title: 'Current Projects' }

export default function CurrentProjectsPage() {
  return (
    <>
      <PageHeader eyebrow="Projects" title="Current Projects" />
      <div className="max-w-site mx-auto px-6 py-16">
        <EntryList entries={data.current} showLogos />
      </div>
    </>
  )
}
