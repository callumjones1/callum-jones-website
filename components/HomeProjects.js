import Link from 'next/link'
import data from '@/data/projects.json'
import { CoverPanel, findCover } from '@/components/Cover'

// Homepage list of the `current` or `past` projects in data/projects.json, in the order they
// appear there. Projects need a `url` to be shown. `authors` says who leads each one, so grants
// held by other people are not mistaken for Callum's. Cards match RecentPublications, with the
// funder's logo from data/logos.json.
export default function HomeProjects({ title, list, href, linkText }) {
  return (
    <section className="bg-paper">
      <div className="max-w-site mx-auto px-6 py-12 md:py-16">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 mb-6">
          <h2 className="type-h2">{title}</h2>
          <Link href={href} className="type-small font-semibold underline underline-offset-4">
            {linkText}
          </Link>
        </div>
        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {data[list].filter((p) => p.url).map((p) => (
            <li key={p.url} className="flex">
              <Link href={p.url} className="group flex w-full flex-col bg-white border border-rule hover:border-ink transition-colors">
                <div className="relative h-36 overflow-hidden border-b border-rule bg-white">
                  <CoverPanel cover={findCover(p)} />
                </div>
                <div className="flex flex-1 flex-col px-5 py-4">
                  <h3 className="text-base font-semibold leading-snug group-hover:underline underline-offset-4">{p.title}</h3>
                  <p className="text-[0.8125rem] leading-normal text-muted mt-1.5">{p.authors}</p>
                  <p className="text-[0.8125rem] leading-normal italic text-muted mt-0.5">{p.venue}, <span className="whitespace-nowrap">{p.year}</span></p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
