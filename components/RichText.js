// Renders *text* in a data string as italics (journal titles in the bio).
export default function RichText({ text }) {
  return text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}
