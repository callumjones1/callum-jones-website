import ProjectPage from '@/components/ProjectPage'
import project from '@/data/ransomware.json'

export const metadata = { title: project.title, description: project.subtitle }

export default function RansomwarePage() {
  return <ProjectPage project={project} eyebrow="Past project" />
}
