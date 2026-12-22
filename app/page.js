import Link from 'next/link'
import Image from 'next/image'
import RichText from '@/components/RichText'
import site from '@/data/site.json'

export default function HomePage() {
  return (
    <>
      {/* Hero: light band on top, dark band below, headshot spanning both,
          name split over two lines and overlapping the photo edge. It sits high
          enough to stay on the grey backdrop, clear of the face and shirt. */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[24%] md:h-[20%] bg-paper" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 top-[24%] md:top-[20%] bg-ink" aria-hidden />

        <div className="relative max-w-site mx-auto px-6 pt-10 md:pt-14 md:pb-20 grid md:grid-cols-[17rem_1fr] lg:grid-cols-[22.5rem_1fr] md:items-start">
          <div>
            <Image
              src="/images/headshot.jpg"
              alt={`Portrait of ${site.name}`}
              width={1000}
              height={1442}
              priority
              className="w-full max-w-xs md:max-w-none aspect-[4/5] object-cover object-[50%_20%]"
            />
          </div>

          <div className="relative z-10 py-10 md:pb-0 md:pt-20 lg:pt-28 md:-ml-12 lg:-ml-16">
            <h1 className="type-hero text-white">
              {site.name.split(' ').slice(0, -1).join(' ')}
              <br />
              {site.name.split(' ').slice(-1).join(' ')}
            </h1>
            <p className="type-label text-white/75 mt-6 md:mt-8 md:pl-20 lg:pl-28">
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
