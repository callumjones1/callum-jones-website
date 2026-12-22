import PageHeader from '@/components/PageHeader'
import EntryList from '@/components/EntryList'
import data from '@/data/publications.json'

export const metadata = { title: 'Commentary' }

export default function CommentaryPage() {
  return (
    <>
      <PageHeader eyebrow="Publications" title="Commentary" />
      <div className="max-w-site mx-auto px-6 py-16">
        <EntryList entries={data.commentary} showLogos />
      </div>
    </>
  )
}
