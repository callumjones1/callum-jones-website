import PageHeader from '@/components/PageHeader'
import SectionLinks from '@/components/SectionLinks'

export const metadata = { title: 'Projects' }

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects" />
      <div className="max-w-site mx-auto px-6 py-16">
        <SectionLinks
          items={[
            { label: 'Current Projects', href: '/projects/current', description: 'Funded research under way.' },
            { label: 'Past Projects', href: '/projects/past', description: 'Earlier research projects.' },
          ]}
        />
      </div>
    </>
  )
}
