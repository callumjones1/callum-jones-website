import ProjectPage from '@/components/ProjectPage'
import project from '@/data/nidg.json'

export const metadata = { title: project.title, description: project.subtitle }

export default function NidgPage() {
  return <ProjectPage project={project} eyebrow="Current project" />
}
