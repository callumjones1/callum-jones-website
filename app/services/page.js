import PageHeader from '@/components/PageHeader'
import EntryList from '@/components/EntryList'
import sections from '@/data/services.json'

export const metadata = { title: 'Editorial & Peer Review' }

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Research" title="Editorial & Peer Review" />
      <div className="max-w-site mx-auto px-6 py-16">
        <div className="space-y-14">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="type-h2 mb-6">{s.heading}</h2>
              {s.items && <EntryList entries={s.items} showLogos />}
              {s.list && (
                <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 type-body italic border-t border-rule pt-6">
                  {s.list.map((x) => (
                    <li key={x.title}>
                      <a href={x.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:no-underline">{x.title}</a>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
