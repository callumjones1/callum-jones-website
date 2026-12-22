import PageHeader from '@/components/PageHeader'
import SectionLinks from '@/components/SectionLinks'

export const metadata = { title: 'Research' }

export default function PublicationsPage() {
  return (
    <>
      <PageHeader title="Research" />
      <div className="max-w-site mx-auto px-6 py-16">
        <SectionLinks
          items={[
            { label: 'Publications', href: '/publications/research', description: 'Articles, books, chapters and reports.' },
            { label: 'Commentary', href: '/publications/commentary', description: 'Analysis and op-eds.' },
            { label: 'Presentations', href: '/presentations', description: 'Conference papers and talks.' },
            { label: 'Editorial & Peer Review', href: '/services', description: 'Journal and research network roles.' },
          ]}
        />
      </div>
    </>
  )
}
