import { Arrow } from "./icons"

export type Doc = { label: string; href: string; note?: string }

const isFile = (href: string) => href.startsWith("/documents/")

/** A list of documents or outside links: one row each, the whole row is the link. */
export default function DocList({ docs, className = "" }: { docs: Doc[]; className?: string }) {
  return (
    <ul className={`border-b-2 border-violet ${className}`}>
      {docs.map((d, i) => (
        <li key={d.href + i} className="border-t border-line-strong first:border-t-2 first:border-violet" data-reveal style={{ "--i": Math.min(i, 6) } as React.CSSProperties}>
          <a href={d.href} target="_blank" rel="noreferrer" className="doc-row group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 py-[clamp(1.1rem,2vw,1.6rem)]">
            <span className="font-display text-[clamp(1.5rem,1.1rem+1.5vw,2.5rem)] leading-[1.06] tracking-[-0.02em] text-violet [overflow-wrap:anywhere]">
              <span className="draw">{d.label}</span>
            </span>
            <span className="doc-row__tag">
              <span>{d.note ?? (isFile(d.href) ? "PDF" : "Link")}</span>
              <Arrow dir={isFile(d.href) ? "down" : "out"} />
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
