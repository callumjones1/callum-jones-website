import PageHeader from '@/components/PageHeader'
import AnalyticsOptOut from '@/components/AnalyticsOptOut'
import site from '@/data/site.json'

export const metadata = { title: 'Privacy' }

const collected = [
  'Your IP address, and the approximate location worked out from it (such as country and city)',
  'The pages you view, when you view them, how long you stay and how far you scroll',
  'The links and buttons you click',
  'The website or search engine that sent you here',
  'Your browser, operating system, device type, screen size and language settings',
  'A random ID, stored in a cookie and in your browser, that recognises repeat visits',
]

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy" />
      <div className="max-w-site mx-auto px-6 py-16">
        <div className="max-w-3xl">
          <p className="type-body mb-6">
            This site records information about visits so that I can understand who my work reaches and
            improve the site. Recording starts when a page loads.
          </p>
          <h2 className="type-h3 mb-3">What is collected</h2>
          <ul className="type-body list-disc pl-6 space-y-2 mb-10">
            {collected.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <h2 className="type-h3 mb-3">Where it goes</h2>
          <p className="type-body mb-6">
            The information is processed and stored for me by PostHog, an analytics company, on servers in
            the United States. See{' '}
            <a href="https://posthog.com/privacy" className="underline underline-offset-4">PostHog&apos;s privacy policy</a>.
            I do not sell it or use it for advertising.
          </p>
          <p className="type-body mb-10">
            Visits also pass through Cloudflare, which helps deliver and protect the site. It processes
            your IP address and details of each page request, and gives me traffic totals. The opt-out below
            does not apply to this. See{' '}
            <a href="https://www.cloudflare.com/privacypolicy/" className="underline underline-offset-4">Cloudflare&apos;s privacy policy</a>.
          </p>
          <h2 className="type-h3 mb-3">Your choice</h2>
          <div className="mb-10"><AnalyticsOptOut /></div>
          <h2 className="type-h3 mb-3">Questions</h2>
          <p className="type-body">
            To ask about your information, or to have it deleted, email{' '}
            <a href={`mailto:${site.email}`} className="underline underline-offset-4">{site.email}</a>.
          </p>
        </div>
      </div>
    </>
  )
}
