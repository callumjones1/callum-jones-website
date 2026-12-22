import PageHeader from '@/components/PageHeader'
import EntryList from '@/components/EntryList'
import RichText from '@/components/RichText'
import project from '@/data/nipg.json'
import site from '@/data/site.json'

export const metadata = { title: project.title, description: project.subtitle }

// Everything here comes from data/nipg.json. Empty sections are hidden.
export default function NipgPage() {
  return (
    <>
      <PageHeader eyebrow="Current project" title={project.title} intro={project.subtitle} />
      <div className="max-w-site mx-auto px-6 py-16 grid md:grid-cols-12 gap-x-10 gap-y-14">
        <div className="md:col-span-8 space-y-14">
          <section>
            <h2 className="type-h2 mb-6">Overview</h2>
            {project.overview.map((p, i) => (
              <p key={i} className="type-body mb-6 max-w-3xl"><RichText text={p} /></p>
            ))}
          </section>
          {project.updates.length > 0 && (
            <section>
              <h2 className="type-h2 mb-6">Progress</h2>
              <EntryList entries={project.updates.map((u) => ({ year: u.date, title: u.title, description: u.text, url: u.url }))} />
            </section>
          )}
          {project.outputs.length > 0 && (
            <section>
              <h2 className="type-h2 mb-6">Outputs</h2>
              <EntryList entries={project.outputs} />
            </section>
          )}
        </div>
        <aside className="md:col-span-4">
          <dl className="bg-paper border border-rule p-6 space-y-5">
            {project.details.map((d) => (
              <div key={d.label}>
                <dt className="type-label text-muted mb-1">{d.label}</dt>
                <dd className="type-body">{d.value}</dd>
              </div>
            ))}
            <div>
              <dt className="type-label text-muted mb-1">Contact</dt>
              <dd className="type-body"><a href={`mailto:${site.email}`} className="underline underline-offset-4 break-words">{site.email}</a></dd>
            </div>
          </dl>
        </aside>
      </div>
    </>
  )
}
