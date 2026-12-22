// Renders two bits of markdown in data strings: *text* as italics and [text](url) as a link.
const italics = (text) => text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))

export default function RichText({ text }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    return link ? (
      <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:no-underline">
        {italics(link[1])}
      </a>
    ) : (
      <span key={i}>{italics(part)}</span>
    )
  })
}
