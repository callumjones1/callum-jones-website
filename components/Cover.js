import Image from 'next/image'
import covers from '@/data/covers.json'

// Journal and book covers, matched on an entry's title or venue via data/covers.json.
// `wide` marks logos and landscape art; anything without an image gets a lettered cover.
export function findCover(entry) {
  const text = `${entry.title} ${entry.venue}`
  return covers.find((c) => text.includes(c.match)) || { name: entry.venue.split(',')[0].replace(/^In /, '') }
}

// Large panel for the homepage cards. The parent sets the height.
export function CoverPanel({ cover }) {
  if (cover.image && cover.wide) {
    return (
      <div className="absolute inset-0 p-5" style={{ backgroundColor: cover.background }}>
        <Image src={cover.image} alt="" width={600} height={350} className="h-full w-full object-contain" />
      </div>
    )
  }
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-ink-soft py-4">
      {cover.image ? (
        <Image src={cover.image} alt="" width={300} height={400} className="h-full w-auto shadow-xl" />
      ) : (
        <div className="h-full aspect-[3/4] bg-paper-soft text-ink border-t-8 border-ink shadow-xl p-3 flex flex-col justify-between">
          <span className="text-[0.95rem] font-bold leading-tight">{cover.name}</span>
          <span className="h-px w-8 bg-ink/40" aria-hidden />
        </div>
      )}
    </div>
  )
}

// Small cover for the publication lists.
export function CoverThumb({ cover }) {
  const frame = 'w-16 md:w-20 self-start shadow-md'
  if (cover.image && cover.wide) {
    return (
      <div className={`${frame} aspect-[3/4] flex items-center p-1.5`} style={{ backgroundColor: cover.background }}>
        <Image src={cover.image} alt="" width={160} height={120} className="w-full h-auto" />
      </div>
    )
  }
  if (cover.image) {
    return <Image src={cover.image} alt="" width={160} height={213} className={`${frame} h-auto`} />
  }
  return (
    <div className={`${frame} aspect-[3/4] bg-white text-ink border-t-4 border-ink p-1.5`} aria-hidden>
      <span className="block text-[0.48rem] md:text-[0.6rem] font-bold leading-tight">{cover.name}</span>
    </div>
  )
}
