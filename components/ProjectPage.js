import PageHeader from '@/components/PageHeader'
import EntryList from '@/components/EntryList'
import RichText from '@/components/RichText'
import site from '@/data/site.json'
import publications from '@/data/publications.json'

// Layout for a single project's page. Content comes from the project's file in data/
// (nipg.json, phd.json, omcg.json, nidg.json). Empty sections are hidden.
// `publications` lists the URLs of entries in data/publications.json to show as outputs;
// `role` states Callum's part in grants held by other people, and `contact: false` hides his email.
const papers = publications.papers.flatMap((s) => s.items)

export default function ProjectPage({ project, eyebrow }) {
  const outputs = [
    ...project.outputs,
    ...(project.publications ?? []).map((url) => {
      const entry = papers.find((p) => p.url === url)
      if (!entry) throw new Error(`${project.title}: no entry in data/publications.json for ${url}`)
      return entry
    }),
  ]
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={project.title} intro={project.subtitle} />
      <div className="max-w-site mx-auto px-6 py-16 grid md:grid-cols-12 gap-x-10 gap-y-14">
        <div className="md:col-span-8 space-y-14">
          <section>
            <h2 className="type-h2 mb-6">Overview</h2>
            {project.overview.map((p, i) => (
              <p key={i} className="type-body mb-6 max-w-3xl"><RichText text={p} /></p>
            ))}
          </section>
          {project.role && (
            <section>
              <h2 className="type-h2 mb-6">My role</h2>
              <p className="type-body max-w-3xl">{project.role}</p>
            </section>
          )}
          {project.updates.length > 0 && (
            <section>
              <h2 className="type-h2 mb-6">Progress</h2>
              <EntryList entries={project.updates.map((u) => ({ year: u.date, title: u.title, description: u.text, url: u.url }))} />
            </section>
          )}
          {outputs.length > 0 && (
            <section>
              <h2 className="type-h2 mb-6">Outputs</h2>
              <EntryList entries={outputs} showCovers />
            </section>
          )}
        </div>
        <aside className="md:col-span-4">
          <dl className="bg-paper border border-rule p-6 space-y-5">
            {project.details.map((d) => (
              <div key={d.label}>
                <dt className="type-label text-muted mb-1">{d.label}</dt>
                <dd className="type-body"><RichText text={d.value} /></dd>
              </div>
            ))}
            {project.contact !== false && (
              <div>
                <dt className="type-label text-muted mb-1">Contact</dt>
                <dd className="type-body"><a href={`mailto:${site.email}`} className="underline underline-offset-4 break-words">{site.email}</a></dd>
              </div>
            )}
          </dl>
        </aside>
      </div>
    </>
  )
}
