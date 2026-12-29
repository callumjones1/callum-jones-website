import site from '@/data/site.json'
import { mainThemes } from '@/lib/themes'

// Structured data that tells search engines who the site is about and which profiles elsewhere
// are the same person. It is not visible on the page. The homepage describes the site and the
// person; `profile` marks the About page as the page about them. Details come from data/site.json.
const home = `${site.url}/`
const personId = `${home}#person`

const person = {
  '@type': 'Person',
  '@id': personId,
  name: site.name,
  alternateName: site.alternateNames,
  honorificPrefix: 'Dr',
  honorificSuffix: site.postnominal,
  url: home,
  image: `${site.url}/images/headshot.jpg`,
  description: site.shortBio[0],
  jobTitle: site.role,
  worksFor: { '@type': 'CollegeOrUniversity', name: 'Deakin University', url: 'https://www.deakin.edu.au/' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Monash University', url: 'https://www.monash.edu/' },
    { '@type': 'CollegeOrUniversity', name: 'The University of Melbourne', url: 'https://www.unimelb.edu.au/' },
  ],
  knowsAbout: mainThemes.filter((t) => t.interest !== false).map((t) => t.label),
  sameAs: [...site.links.map((l) => l.url), ...site.otherProfiles],
}

const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [{ '@type': 'WebSite', '@id': `${home}#website`, name: site.name, url: home, about: { '@id': personId } }, person],
}
const profileSchema = { '@context': 'https://schema.org', '@type': 'ProfilePage', url: `${home}about/`, mainEntity: person }

export default function PersonSchema({ profile = false }) {
  const json = JSON.stringify(profile ? profileSchema : homeSchema).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
