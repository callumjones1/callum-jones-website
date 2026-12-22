import Link from 'next/link'
import Image from 'next/image'
import RichText from '@/components/RichText'
import site from '@/data/site.json'

export default function HomePage() {
  return (
    <>
      {/* Hero: light band on top, dark band below, headshot spanning both,
          name set large in white over the dark band. */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[30%] md:h-[34%] bg-paper" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 top-[30%] md:top-[34%] bg-ink" aria-hidden />

        <div className="relative max-w-site mx-auto px-6 pt-10 md:pt-14 grid md:grid-cols-12 md:items-end">
          <div className="md:col-span-5 lg:col-span-5">
            <Image
              src="/images/headshot.jpg"
              alt={`Portrait of ${site.name}`}
              width={1000}
              height={1442}
              priority
              className="w-full max-w-md md:max-w-none aspect-[4/5] object-cover object-[50%_20%]"
            />
          </div>

          <div className="md:col-span-7 lg:col-span-7 md:-ml-20 lg:-ml-28 relative z-10 py-10 md:pb-24 lg:pb-32">
            <h1 className="type-hero text-white">
              {site.name.split(' ').slice(0, -1).join(' ')}
              <br />
              {site.name.split(' ').slice(-1).join(' ')}
            </h1>
            <p className="type-label text-white/75 mt-6 md:mt-8 md:pl-24 lg:pl-32">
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
