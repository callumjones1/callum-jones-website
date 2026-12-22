import PageHeader from '@/components/PageHeader'
import EntryList from '@/components/EntryList'
import sections from '@/data/media.json'

export const metadata = { title: 'Media' }

export default function MediaPage() {
  return (
    <>
      <PageHeader title="Media" />
      <div className="max-w-site mx-auto px-6 py-16">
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
