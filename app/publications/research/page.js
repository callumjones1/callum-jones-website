import PageHeader from '@/components/PageHeader'
import PublicationList from '@/components/PublicationList'
import data from '@/data/publications.json'

export const metadata = { title: 'Publications' }

export default function ResearchPublicationsPage() {
  return (
    <>
      <PageHeader eyebrow="Research" title="Publications" />
      <div className="max-w-site mx-auto px-6 py-16">
        <PublicationList sections={data.papers} />
      </div>
    </>
  )
}
