import ProjectPage from '@/components/ProjectPage'
import project from '@/data/phd.json'

export const metadata = { title: project.title, description: project.subtitle }

export default function PhdPage() {
  return <ProjectPage project={project} eyebrow="PhD project" />
}
