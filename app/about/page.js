import PageHeader from '@/components/PageHeader'
import Link from 'next/link'
import PersonSchema from '@/components/PersonSchema'
import RichText from '@/components/RichText'
import site from '@/data/site.json'
import { mainThemes, subthemesOf } from '@/lib/themes'

export const metadata = { title: 'About' }

// Every research theme, apart from any marked `interest: false` in data/themes.json.
const interests = mainThemes.filter((t) => t.interest !== false)

function ThemeLink({ theme }) {
  return <Link href={`/publications/research?theme=${theme.id}`} className="underline underline-offset-4 hover:no-underline">{theme.label}</Link>
}

export default function AboutPage() {
  return (
    <>
      <PersonSchema profile />
      <PageHeader eyebrow="About" title="Bio" />
      <div className="max-w-site mx-auto px-6 py-16 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-8 max-w-3xl">
          {site.bio.map((p, i) => (
            <p key={i} className="type-body mb-6"><RichText text={p} sameTab /></p>
          ))}
        </div>
        <aside className="md:col-span-4">
          <p className="type-label text-muted mb-3">Research interests</p>
          <ul className="space-y-2 type-body mb-10">
            {interests.map((t) => (
              <li key={t.id}>
                <ThemeLink theme={t} />
                {subthemesOf(t.id).length > 0 && (
                  <ul className="mt-2 mb-3 pl-4 border-l border-rule space-y-1.5 type-small">
                    {subthemesOf(t.id).map((sub) => <li key={sub.id}><ThemeLink theme={sub} /></li>)}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <p className="type-label text-muted mb-3">Contact</p>
          <a href={`mailto:${site.email}`} className="type-body underline underline-offset-4">{site.email}</a>
        </aside>
      </div>
    </>
  )
}
