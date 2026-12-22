import ProjectPage from '@/components/ProjectPage'
import project from '@/data/nipg.json'

export const metadata = { title: project.title, description: project.subtitle }

export default function NipgPage() {
  return <ProjectPage project={project} eyebrow="Current project" />
}
