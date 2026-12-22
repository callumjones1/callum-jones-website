import { CoverThumb, findCover } from '@/components/Cover'

// Generic list for publications, presentations, services, projects and media.
// Entry shape: { title, authors?, venue?, year?, type?, description?, url?, venueUrl? }
// `showCovers` adds the journal or book cover beside each entry (see data/covers.json).
export default function EntryList({ entries, empty = 'Nothing here yet.', showCovers = false }) {
  if (!entries?.length) return <p className="type-body text-muted">{empty}</p>

  return (
    <ol className="divide-y divide-rule border-y border-rule">
      {entries.map((e, i) => {
        const Title = e.url ? 'a' : 'span'
        return (
          <li key={i} className={`grid gap-y-1 py-6 ${showCovers ? 'grid-cols-[4rem_1fr] md:grid-cols-[3rem_5rem_1fr] gap-x-5 md:gap-x-8' : 'md:grid-cols-[10rem_1fr] gap-x-8'}`}>
            <p className={`type-small text-muted md:pt-0.5 ${showCovers ? 'col-span-2 md:col-span-1 mb-1 md:mb-0' : ''}`}>{e.year}</p>
            {showCovers && <CoverThumb cover={findCover(e)} />}
            <div>
              {e.type && <p className="type-label text-muted mb-1.5">{e.type}</p>}
              <h3 className="type-h3">
                <Title
                  {...(e.url ? { href: e.url, target: '_blank', rel: 'noopener noreferrer', className: 'underline-offset-4 hover:underline' } : {})}
                >
                  {e.title}
                </Title>
              </h3>
              {e.authors && <p className="type-small text-muted mt-1">{e.authors}</p>}
              {e.venue && (
                <p className="type-small italic text-muted mt-0.5">
                  {e.venueUrl ? (
                    <a href={e.venueUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">{e.venue}</a>
                  ) : e.venue}
                </p>
              )}
              {e.description && <p className="type-body mt-2 max-w-3xl">{e.description}</p>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
