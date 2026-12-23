import Link from 'next/link'

// Renders two bits of markdown in data strings: *text* as italics and [text](url) as a link.
// Links open in a new tab, including links to other pages of this site unless `sameTab` is set.
const italics = (text) => text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))

export default function RichText({ text, sameTab = false }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    const internal = link?.[2].startsWith('/')
    const Anchor = internal ? Link : 'a'
    return link ? (
      <Anchor key={i} href={link[2]} {...(internal && sameTab ? {} : { target: '_blank', rel: 'noopener noreferrer' })} className="underline underline-offset-4 hover:no-underline">
        {italics(link[1])}
      </Anchor>
    ) : (
      <span key={i}>{italics(part)}</span>
    )
  })
}
