import PageHeader from '@/components/PageHeader'
import SectionLinks from '@/components/SectionLinks'

export const metadata = { title: 'Publications' }

export default function PublicationsPage() {
  return (
    <>
      <PageHeader title="Publications" />
      <div className="max-w-site mx-auto px-6 py-16">
        <SectionLinks
          items={[
            { label: 'Research Publications', href: '/publications/research', description: 'Journal articles, books, book chapters, preprints, reports and submissions.' },
            { label: 'Commentary', href: '/publications/commentary', description: 'Analysis and op-eds for The Conversation, Daily Maverick and Monash Lens.' },
          ]}
        />
      </div>
    </>
  )
}
