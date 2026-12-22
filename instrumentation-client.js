// Visitor analytics (PostHog). Next.js runs this file before the page hydrates.
// Settings are in data/analytics.json. The token is a public, write-only key.
// If you change what is collected here, update app/privacy/page.js to match.
import posthog from 'posthog-js'
import analytics from '@/data/analytics.json'

// Only the live site is tracked, so local previews do not pollute the numbers.
if (analytics.posthogToken && analytics.siteHosts.includes(window.location.hostname)) {
  try {
    posthog.init(analytics.posthogToken, {
      api_host: analytics.posthogHost,
      // Includes page views on in-site navigation, and page leaves (time on page).
      defaults: '2026-08-30',
      // Keep a profile per visitor, so return visits and first referrer are visible.
      person_profiles: 'always',
      disable_session_recording: true,
      capture_heatmaps: false,
      disable_surveys: true,
    })
  } catch (error) {
    console.error('Analytics failed to start', error)
  }
}
