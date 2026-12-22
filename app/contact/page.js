import PageHeader from '@/components/PageHeader'
import site from '@/data/site.json'

export const metadata = { title: 'Contact', description: `How to contact ${site.name}.` }

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" />
      <div className="max-w-site mx-auto px-6 py-16">
        <h2 className="type-label text-muted mb-2">Email</h2>
        <a href={`mailto:${site.email}`} className="type-lead font-semibold underline underline-offset-4 break-words">{site.email}</a>
      </div>
    </>
  )
}
