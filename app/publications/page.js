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
            { label: 'Papers', href: '/publications/papers', description: 'Journal articles, books, chapters, preprints and reports.' },
            { label: 'Commentary', href: '/publications/commentary', description: 'Analysis and op-eds for The Conversation, Daily Maverick and Monash Lens.' },
          ]}
        />
      </div>
    </>
  )
}
