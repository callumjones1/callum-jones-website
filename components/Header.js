'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { navItems } from '@/lib/nav'
import site from '@/data/site.json'
import SocialLinks from '@/components/SocialLinks'

// One size for everything written in the header.
const MENU_TEXT = 'text-[0.95rem] xl:text-[1.0625rem]'

function isActive(pathname, item) {
  const path = pathname.replace(/\/$/, '') || '/'
  return [item, ...(item.children ?? [])].some(({ href }) => path === href || path.startsWith(href + '/'))
}

export default function Header() {
  const pathname = usePathname()
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  // Close menus on navigation.
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setMobileOpen(false)
    setOpenDropdown(null)
  }

  useEffect(() => {
    if (!mobileOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  return (
    <header className="bg-paper text-ink">
      <div className="border-b border-ink/40">
        <div className="max-w-site mx-auto px-6 flex items-center justify-between gap-6 h-20">
          {/* Home icon; the name joins it on inner pages (the homepage hero already shows it). */}
          <Link href="/" aria-label={`${site.name}: home`} title="Home" className="flex items-center gap-2.5 py-2 hover:opacity-75 transition-opacity">
            <svg className="w-8 h-8 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M3 11.5 12 4l9 7.5M5.5 9.5V20h4.75v-5.5h3.5V20h4.75V9.5" />
            </svg>
            {pathname !== '/' && <span className={`font-semibold ${MENU_TEXT} whitespace-nowrap`}>{site.name}</span>}
          </Link>

          <nav className="hidden lg:flex items-center ml-auto" aria-label="Main">
            {navItems.map((item, idx) => {
              const active = isActive(pathname, item)
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onFocus={() => setOpenDropdown(item.label)}
                >
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`nav-link inline-flex items-center mx-3.5 py-2 ${MENU_TEXT} transition-colors ${active ? 'text-ink' : 'text-ink/85 hover:text-ink'}`}
                  >
                    {item.label}
                    {item.children && (
                      <svg className="ml-1.5 w-2.5 h-2.5 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 10 10" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M1.5 3.25 5 6.75l3.5-3.5" />
                      </svg>
                    )}
                  </Link>
                  {item.children && openDropdown === item.label && (
                    <div
                      className={`absolute top-full z-50 pt-2 ${idx >= navItems.length - 2 ? 'right-0' : 'left-0'}`}
                      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpenDropdown(null)}
                    >
                      <div className="bg-paper-soft border border-rule shadow-lg min-w-48 py-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={`block whitespace-nowrap px-4 py-2.5 ${MENU_TEXT} text-ink/85 hover:text-ink hover:bg-paper transition-colors`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-6 flex-shrink-0">
            <span className="h-5 w-px bg-ink/30" aria-hidden />
            <SocialLinks />
          </div>

          <button
            className="lg:hidden p-2 -mr-2 text-ink"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.75}>
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-[60] transition-opacity duration-200 ${mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={!mobileOpen}
      >
        <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={`absolute top-0 right-0 h-full w-[85vw] max-w-sm bg-paper-soft shadow-2xl flex flex-col transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="h-20 px-6 flex items-center justify-between border-b border-rule">
            <span className="font-serif font-bold text-lg">Menu</span>
            <button onClick={() => setMobileOpen(false)} className="p-2 -mr-2" aria-label="Close menu">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.75}>
                <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <ul className="flex-1 overflow-y-auto py-2">
            {navItems.map((item) => (
              <li key={item.label} className="border-b border-rule/60">
                <Link
                  href={item.href}
                  className={`block px-6 py-4 text-lg ${isActive(pathname, item) ? 'font-semibold' : ''}`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="pb-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className="block pl-10 pr-6 py-2 text-base text-ink/75">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="px-6 py-5 border-t border-rule">
            <SocialLinks variant="labels" className="flex-col !items-start" />
          </div>
        </div>
      </div>
    </header>
  )
}
