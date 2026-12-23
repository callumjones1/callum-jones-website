import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import site from '@/data/site.json'

export const metadata = {
  metadataBase: new URL(site.url),
  // Each page names its own address as the main one, without any ?theme= or ?sort=.
  alternates: { canonical: './' },
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.shortBio[0],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
