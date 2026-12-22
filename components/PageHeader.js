// Two-tone title band for inner pages, echoing the homepage hero.
export default function PageHeader({ eyebrow, title, intro }) {
  return (
    <section className="bg-ink text-white">
      <div className="max-w-site mx-auto px-6 py-14 md:py-20">
        {eyebrow && <p className="type-label text-white/60 mb-3">{eyebrow}</p>}
        <h1 className="type-h1">{title}</h1>
        {intro && <p className="type-lead text-white/75 mt-4 max-w-3xl">{intro}</p>}
      </div>
    </section>
  )
}
