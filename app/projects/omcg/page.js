import ProjectPage from '@/components/ProjectPage'
import project from '@/data/omcg.json'

export const metadata = { title: project.title, description: project.subtitle }

export default function OmcgPage() {
  return <ProjectPage project={project} eyebrow="Current project" />
}
