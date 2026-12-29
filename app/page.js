import Link from 'next/link'
import Image from 'next/image'
import HomeProjects from '@/components/HomeProjects'
import PersonSchema from '@/components/PersonSchema'
import RecentPublications from '@/components/RecentPublications'
import RichText from '@/components/RichText'
import site from '@/data/site.json'

// Longer than the site name alone, so searches that add a field or university can match it.
export const metadata = { title: { absolute: `${site.name} | ${site.role}, Deakin University` } }

export default function HomePage() {
  return (
    <>
      <PersonSchema />
      {/* Hero: light band on top, dark band below, headshot spanning both and
          standing on the bottom edge. The name sits beside the photo,
          centred in the dark band. On phones the photo is smaller and
          centred, with the name below. */}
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
            className="block w-56 mx-auto aspect-[4/5] object-cover object-[50%_20%] md:w-64 lg:w-[21rem] md:h-auto md:mx-0 md:aspect-auto shrink-0"
          />

          <div className="relative z-10 text-center md:text-left py-8 md:pt-0 md:pb-[7rem] lg:pb-[9rem] md:pl-10 lg:pl-16">
            <h1 className="type-hero text-white">
              {site.name}, {site.postnominal}
            </h1>
            <p className="type-label text-white/75 mt-4 md:mt-5 lg:mt-6">{site.role}</p>
          </div>
        </div>
      </section>

      {/* Bio: lead paragraph on the left, the rest on the right, full content width */}
      <section className="max-w-site mx-auto w-full px-6 py-14 md:py-20 grid lg:grid-cols-2 gap-x-16 gap-y-6">
        <p className="type-lead lg:text-[1.5rem] lg:leading-normal">
          <RichText text={site.shortBio[0]} sameTab />
        </p>
        <div>
          {site.shortBio.slice(1).map((p, i) => (
            <p key={i} className="type-body text-muted mb-6"><RichText text={p} sameTab /></p>
          ))}
          <Link href="/about" className="type-small font-semibold underline underline-offset-4">
            Read full bio
          </Link>
        </div>
      </section>

      <HomeProjects title="Current projects" list="current" href="/projects" linkText="View all projects" />

      <RecentPublications />

      <HomeProjects title="Past projects" list="past" href="/projects/past" linkText="View past projects" />
    </>
  )
}
