import Link from 'next/link'
import data from '@/data/projects.json'

// Homepage list of the `current` projects in data/projects.json. `authors` says who leads each
// one, so grants held by other people are not mistaken for Callum's.
export default function CurrentProjects() {
  return (
    <section className="bg-paper">
      <div className="max-w-site mx-auto px-6 py-12 md:py-16">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 mb-6">
          <h2 className="type-h2">Current projects</h2>
          <Link href="/projects" className="type-small font-semibold underline underline-offset-4">
            View all projects
          </Link>
        </div>
        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.current.map((p) => (
            <li key={p.url} className="flex">
              <Link href={p.url} className="group flex w-full flex-col bg-white border border-rule p-6 hover:border-ink transition-colors">
                <h3 className="type-h3 group-hover:underline underline-offset-4">{p.title}</h3>
                <p className="type-small text-muted mt-2">{p.authors}</p>
                <p className="type-small italic text-muted mt-auto pt-4">{p.venue}, <span className="whitespace-nowrap">{p.year}</span></p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
