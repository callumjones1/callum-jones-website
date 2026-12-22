import Link from 'next/link'
import site from '@/data/site.json'
import SocialLinks from '@/components/SocialLinks'

export default function Footer() {
  return (
    <footer className="bg-ink text-white mt-auto">
      <div className="max-w-site mx-auto px-6 py-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <p className="font-serif font-bold text-2xl mb-2">{site.name}</p>
          <p className="type-small text-white/70">{site.role}</p>
        </div>
        <div className="flex flex-col items-start md:items-end gap-3">
          <SocialLinks variant="labels" />
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} {site.name} · <Link href="/privacy" className="underline underline-offset-4 hover:text-white">Privacy</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
