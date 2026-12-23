// Two-tone title band for inner pages, echoing the homepage hero. `aside` sits at the right, or below on phones.
export default function PageHeader({ eyebrow, title, intro, aside }) {
  return (
    <section className="bg-ink text-white">
      <div className={`max-w-site mx-auto px-6 ${aside ? 'py-10 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-8' : 'py-14 md:py-20'}`}>
        <div>
          {eyebrow && <p className="type-label text-white/60 mb-3">{eyebrow}</p>}
          <h1 className="type-h1">{title}</h1>
          {intro && <p className="type-lead text-white/75 mt-4 max-w-3xl">{intro}</p>}
        </div>
        {aside}
      </div>
    </section>
  )
}
