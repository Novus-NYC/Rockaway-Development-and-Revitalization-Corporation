import Link from "next/link"
import { Arrow } from "./icons"

/** Closing links at the foot of a page, on the brass's light gold: the related pages, lettered large. */
export default function Related({ title = "Related", links }: { title?: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title} className="bg-brass-light text-violet">
      <div className="wrap grid12 gap-y-6 py-[var(--s-normal)]">
        <p className="col-span-12 font-display text-[clamp(1.5rem,1.1rem+1.4vw,2.5rem)] leading-tight tracking-[-0.02em] lg:col-span-4">{title}</p>
        <ul className="col-span-12 border-b border-violet/30 lg:col-span-8">
          {links.map((l) => (
            <li key={l.href} className="border-t border-violet/30">
              <Link href={l.href} className="group flex min-h-[44px] items-baseline justify-between gap-6 py-5">
                <span className="font-display text-[clamp(1.625rem,1.1rem+2vw,3.25rem)] leading-[1.02] tracking-[-0.025em]">
                  <span className="draw">{l.label}</span>
                </span>
                <Arrow className="shrink-0 text-[1.5rem]" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
