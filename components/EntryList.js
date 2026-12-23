import Link from 'next/link'
import { CoverThumb, findCover } from '@/components/Cover'
import RichText from '@/components/RichText'

// Generic list for publications, presentations, services, projects and media.
// Entry shape: { title, authors?, venue?, year?, type?, description?, url?, venueUrl?, citations? }
// An entry with { employer, venue?, year, roles: [entries] } groups several roles at one employer.
// `onCitations` makes the "Cited by" counts clickable.
// `showCovers` adds the journal or book cover beside each entry (see components/Cover.js);
// `showLogos` does the same for lists of organisations, with square tiles and a wider date column.
export default function EntryList({ entries, empty = 'Nothing here yet.', showCovers = false, showLogos = false, onCitations }) {
  if (!entries?.length) return <p className="type-body text-muted">{empty}</p>

  const thumbs = showCovers || showLogos
  const columns = !thumbs
    ? 'md:grid-cols-[10rem_1fr] gap-x-8'
    : `grid-cols-[4rem_1fr] gap-x-5 md:gap-x-8 ${showLogos ? 'md:grid-cols-[6.5rem_5rem_1fr]' : 'md:grid-cols-[3.5rem_5rem_1fr]'}`

  return (
    <ol className="divide-y divide-rule border-y border-rule">
      {entries.map((e, i) => {
        if (e.roles) {
          return (
            <li key={i} className={`grid gap-y-1 py-6 ${columns}`}>
              <p className={`type-small text-muted md:pt-0.5 ${thumbs ? 'col-span-2 md:col-span-1 mb-1 md:mb-0' : ''}`}>{e.year}</p>
              {thumbs && <CoverThumb cover={findCover({ title: '', venue: e.employer })} square={showLogos} />}
              <div>
                <h3 className="type-h3">{e.employer}</h3>
                {e.venue && <p className="type-small italic text-muted mt-0.5">{e.venue}</p>}
                <Roles roles={e.roles} />
              </div>
            </li>
          )
        }
        const internal = e.url?.startsWith('/')
        const Title = internal ? Link : e.url ? 'a' : 'span'
        return (
          <li key={i} className={`grid gap-y-1 py-6 ${columns}`}>
            <p className={`type-small text-muted md:pt-0.5 ${thumbs ? 'col-span-2 md:col-span-1 mb-1 md:mb-0' : ''}`}>{e.year}</p>
            {thumbs && <CoverThumb cover={findCover(e)} square={showLogos} />}
            <div>
              {e.type && <p className="type-label text-muted mb-1.5">{e.type}</p>}
              <h3 className="type-h3">
                <Title
                  {...(e.url ? { href: e.url, ...(internal ? {} : { target: '_blank', rel: 'noopener noreferrer' }), className: 'underline-offset-4 hover:underline' } : {})}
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
              {e.citations > 0 && (
                <p className="type-small text-muted mt-0.5">
                  {onCitations ? (
                    <button type="button" onClick={onCitations} className="underline underline-offset-4 cursor-pointer hover:text-ink">Cited by {e.citations}</button>
                  ) : `Cited by ${e.citations}`}
                </p>
              )}
              {e.description && <p className="type-body mt-2 max-w-3xl"><RichText text={e.description} /></p>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

// Roles under one employer, joined by a line with a dot for each role.
function Roles({ roles }) {
  return (
    <ol className="mt-5">
      {roles.map((r, i) => (
        <li key={i} className="relative pl-6 pb-6 last:pb-0">
          {i < roles.length - 1 && <span className="absolute left-[3px] top-3 -bottom-3 w-0.5 bg-rule" aria-hidden />}
          <span className="absolute left-0 top-[0.55rem] h-2 w-2 rounded-full bg-ink" aria-hidden />
          <h4 className="type-body font-semibold leading-normal">
            {r.url ? <Link href={r.url} className="underline-offset-4 hover:underline">{r.title}</Link> : r.title}
          </h4>
          <p className="type-small text-muted">{r.year}</p>
          {r.description && <p className="type-body mt-1.5 max-w-3xl"><RichText text={r.description} /></p>}
        </li>
      ))}
    </ol>
  )
}
