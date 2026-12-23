import ProjectPage from '@/components/ProjectPage'
import project from '@/data/pathways.json'

export const metadata = { title: project.title, description: project.subtitle }

export default function PathwaysPage() {
  return <ProjectPage project={project} eyebrow="Past project" />
}
