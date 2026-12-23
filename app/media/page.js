import PageHeader from '@/components/PageHeader'
import EntryList from '@/components/EntryList'
import sections from '@/data/media.json'
import site from '@/data/site.json'

export const metadata = { title: 'Media' }

export default function MediaPage() {
  return (
    <>
      <PageHeader title="Media" />
      <div className="max-w-site mx-auto px-6 py-16">
        <section className="bg-paper border border-rule p-8 mb-14">
          <h2 className="type-h2 mb-2">Media enquiries</h2>
          <p className="type-body max-w-3xl mb-4">
            Callum is available for comment and interviews on {site.mediaTopics.slice(0, -1).join(', ')} and {site.mediaTopics.at(-1)}.
          </p>
          <a href={`mailto:${site.email}`} className="type-body font-semibold underline underline-offset-4 break-words">{site.email}</a>
        </section>
        <div className="space-y-14">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="type-h2 mb-6">{s.heading}</h2>
              <EntryList entries={s.items} showLogos />
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
