import Link from 'next/link'
import Image from 'next/image'
import RichText from '@/components/RichText'
import site from '@/data/site.json'

export default function HomePage() {
  return (
    <>
      {/* Hero: light band on top, dark band below, headshot spanning both and
          standing on the bottom edge. The name is split over two lines beside
          the photo, centred in the dark band. */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[24%] md:h-[27%] lg:h-[23%] bg-paper" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 top-[24%] md:top-[27%] lg:top-[23%] bg-ink" aria-hidden />

        <div className="relative max-w-site mx-auto px-6 pt-10 md:pt-14 md:flex md:items-end">
          <Image
            src="/images/headshot.jpg"
            alt={`Portrait of ${site.name}`}
            width={1000}
            height={1442}
            priority
            className="block w-60 md:w-64 lg:w-[21rem] h-auto max-w-none shrink-0"
          />

          <div className="relative z-10 py-8 md:pt-0 md:pb-20 lg:pb-[5.75rem] md:pl-10 lg:pl-16">
            <h1 className="type-hero text-white">
              {site.name.split(' ').slice(0, -1).join(' ')}
              <br />
              {site.name.split(' ').slice(-1).join(' ')}
            </h1>
            <p className="type-label text-white/75 mt-5 md:mt-7">
              {site.role}
            </p>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="max-w-site mx-auto px-6 py-16 md:py-24">
        <div className="max-w-3xl mx-auto">
          {site.shortBio.map((p, i) => (
            <p key={i} className={i === 0 ? 'type-lead mb-6' : 'type-body text-muted mb-6'}><RichText text={p} /></p>
          ))}
          <Link href="/about" className="type-small font-semibold underline underline-offset-4">
            Read full bio
          </Link>
        </div>
      </section>
    </>
  )
}
