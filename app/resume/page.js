import PageHeader from '@/components/PageHeader'
import EntryList from '@/components/EntryList'
import SectionLinks from '@/components/SectionLinks'
import data from '@/data/resume.json'
import { assetUrl } from '@/lib/base-path'

export const metadata = { title: 'Resume' }

export default function ResumePage() {
  return (
    <>
      <PageHeader title="Resume" />
      <div className="max-w-site mx-auto px-6 py-16">
        {data.pdf && (
          <a
            href={assetUrl(data.pdf)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mb-12 bg-ink text-white type-small font-semibold px-6 py-3 hover:bg-ink-soft transition-colors"
          >
            Download full CV (PDF)
          </a>
        )}
        <div className="space-y-14">
          {data.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="type-h2 mb-6">{s.heading}</h2>
              <EntryList entries={s.items} showLogos />
            </section>
          ))}
          <section>
            <h2 className="type-h2 mb-6">Publications and media</h2>
            <SectionLinks
              newTab
              items={[
                { label: 'Publications', href: '/publications/research', description: 'Articles, books, chapters and reports.' },
                { label: 'Commentary', href: '/publications/commentary', description: 'Analysis and op-eds.' },
                { label: 'Media coverage', href: '/media', description: 'News coverage and interviews.' },
              ]}
            />
          </section>
        </div>
      </div>
    </>
  )
}
