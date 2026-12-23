import Image from 'next/image'
import covers from '@/data/covers.json'
import logos from '@/data/logos.json'

// Journal and book covers are matched on an entry's title or venue (data/covers.json), then
// organisation logos on its venue only (data/logos.json), then an icon for its type.
// `wide` marks logos and landscape art; anything without an image gets a lettered cover.
export function findCover(entry) {
  const text = `${entry.title} ${entry.venue}`
  const name = entry.venue.split(',')[0].replace(/^In /, '')
  const cover = covers.find((c) => text.includes(c.match))
  if (cover) return cover
  const logo = logos.find((l) => entry.venue.includes(l.match))
  if (logo) return { ...logo, name, wide: true }
  return { name, icon: ICONS[entry.type] ? entry.type : undefined }
}

const ICONS = {
  Report: 'M6 3h8l4 4v14H6zM14 3v4h4M9 17v-3M12 17v-6M15 17v-4',
  Submission: 'M3 9l9-5 9 5zM5 9v8M9.7 9v8M14.3 9v8M19 9v8M3 20h18M4 17h16',
  Podcast: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6',
  Radio: 'M4 9h16v11H4zM7 9l10-5M8 17.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM14 13h3M14 16.5h3',
}

function TypeIcon({ type, className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={ICONS[type]} />
    </svg>
  )
}

// Large panel for the homepage cards. The parent sets the height.
export function CoverPanel({ cover }) {
  if (cover.image && cover.wide) {
    return (
      <div className="absolute inset-0 p-4" style={{ backgroundColor: cover.background }}>
        <Image src={cover.image} alt="" width={600} height={350} className="h-full w-full object-contain" />
      </div>
    )
  }
  if (cover.icon) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-backing text-ink-soft">
        <TypeIcon type={cover.icon} className="h-16 w-16" />
      </div>
    )
  }
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-backing py-3">
      {cover.image ? (
        <Image src={cover.image} alt="" width={300} height={400} className="h-full w-auto shadow-xl" />
      ) : (
        <div className="h-full aspect-[3/4] bg-paper-soft text-ink border-t-4 border-ink shadow-xl p-2 flex flex-col justify-between">
          <span className="text-[0.7rem] font-bold leading-tight">{cover.name}</span>
          <span className="h-px w-5 bg-ink/40" aria-hidden />
        </div>
      )}
    </div>
  )
}

// Small cover for the lists. `square` suits lists made up mostly of logos.
export function CoverThumb({ cover, square = false }) {
  const shape = square ? 'aspect-square' : 'aspect-[3/4]'
  const frame = 'w-16 md:w-20 self-start shadow-md'
  if (cover.image && cover.wide) {
    return (
      <div className={`${frame} ${shape} flex items-center ${square ? 'p-1' : 'p-1.5'}`} style={{ backgroundColor: cover.background }}>
        <Image src={cover.image} alt="" width={160} height={120} className="w-full h-auto" />
      </div>
    )
  }
  if (cover.icon) {
    return (
      <div className={`${frame} ${shape} flex flex-col items-center justify-center gap-1.5 bg-ink-soft text-white`} aria-hidden>
        <TypeIcon type={cover.icon} className="w-8 h-8 md:w-10 md:h-10" />
        <span className="text-[0.5rem] md:text-[0.6rem] font-semibold uppercase tracking-wider">{cover.icon}</span>
      </div>
    )
  }
  if (cover.image) {
    return <Image src={cover.image} alt="" width={160} height={213} className={`${frame} h-auto`} />
  }
  return (
    <div className={`${frame} ${shape} bg-white text-ink border-t-4 border-ink p-1.5`} aria-hidden>
      <span className="block text-[0.48rem] md:text-[0.6rem] font-bold leading-tight">{cover.name}</span>
    </div>
  )
}
