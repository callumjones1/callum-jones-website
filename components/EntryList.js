// Generic list for publications, presentations, services, projects and media.
// Entry shape: { title, authors?, venue?, year?, type?, description?, url? }
export default function EntryList({ entries, empty = 'Nothing here yet.' }) {
  if (!entries?.length) return <p className="type-body text-muted">{empty}</p>

  return (
    <ol className="divide-y divide-rule border-y border-rule">
      {entries.map((e, i) => {
        const Title = e.url ? 'a' : 'span'
        return (
          <li key={i} className="grid md:grid-cols-[9rem_1fr] gap-x-8 gap-y-1 py-6">
            <p className="type-small text-muted md:pt-0.5">{e.year}</p>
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
              {e.venue && <p className="type-small italic text-muted mt-0.5">{e.venue}</p>}
              {e.description && <p className="type-body mt-2 max-w-3xl">{e.description}</p>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
