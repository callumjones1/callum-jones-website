'use client'

import { useSyncExternalStore } from 'react'
import posthog from 'posthog-js'

const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getStatus() {
  if (!posthog.__loaded) return 'off'
  return posthog.has_opted_out_capturing() ? 'out' : 'in'
}

function toggle() {
  if (getStatus() === 'in') posthog.opt_out_capturing()
  else posthog.opt_in_capturing()
  listeners.forEach((listener) => listener())
}

const messages = {
  in: 'Your visits from this browser are being recorded.',
  out: 'You have opted out. Visits from this browser are not recorded.',
  off: 'Analytics is not running in this browser.',
}

export default function AnalyticsOptOut() {
  const status = useSyncExternalStore(subscribe, getStatus, () => 'off')
  return (
    <div>
      <p className="type-body mb-4" role="status">{messages[status]}</p>
      {status !== 'off' && (
        <button type="button" onClick={toggle} className="type-small bg-ink text-white px-5 py-3 cursor-pointer">
          {status === 'in' ? 'Opt out of analytics' : 'Opt back in'}
        </button>
      )}
    </div>
  )
}
