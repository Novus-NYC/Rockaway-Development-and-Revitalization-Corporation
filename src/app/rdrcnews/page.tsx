import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Arrow } from "@/lib/components/icons"
import { posts, shortDate } from "@/lib/content"
import { media } from "@/lib/media"
import { recentNews } from "@/data/recent-news"

export const metadata: Metadata = {
  title: "RDRC News",
  description: "News, press releases, event recaps and coverage of the Rockaway Development & Revitalization Corporation.",
}

export default function Page() {
  const archive = posts.map((post) => ({ ...post, kind: "archive" as const }))
  const coverage = recentNews.map((item) => ({ ...item, kind: "coverage" as const }))
  const all = [...archive, ...coverage].sort((a, b) => b.date.localeCompare(a.date))
  const years = [...new Set(all.map((item) => item.date.slice(0, 4)))]
  return (
    <>
      <header className="news-hero text-paper">
        <Image src="/media/2019/05/contact-us-header.jpg" alt="Neighbors gathered at a concert on the Beach 20th Street Plaza" fill sizes="100vw" priority className="news-hero__image" />
        <div className="news-hero__shade" aria-hidden="true" />
        <div className="wrap news-hero__content">
          <p className="news-hero__eyebrow"><span aria-hidden="true" /> RDRC News</p>
          <h1 className="news-hero__title">In the<br />News</h1>
          <p className="news-hero__summary">{all.length} stories and updates from {years[years.length - 1]} to {years[0]}.</p>
          <nav aria-label="Jump to year" className="mt-7 flex flex-wrap gap-2">
            {years.map((year) => <a key={year} href={`#y-${year}`} className="news-hero__year">{year} <Arrow dir="down" /></a>)}
          </nav>
        </div>
      </header>
      <div className="news wrap pb-[var(--s-normal)] pt-[var(--s-tight)]">
        {years.map((year) => (
          <section key={year} aria-labelledby={`y-${year}`} className="grid12 mt-[var(--s-tight)] gap-y-4 first:mt-0">
            <div className="col-span-12 lg:col-span-3">
              <h2 id={`y-${year}`} className="tabular scroll-mt-28 font-display text-[clamp(2.75rem,2rem+3.4vw,5.5rem)] leading-[0.9] tracking-[-0.03em] text-violet lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">{year}</h2>
            </div>
            <ul className="col-span-12 border-b border-line lg:col-span-9">
              {all.filter((item) => item.date.startsWith(year)).map((item) => {
                if (item.kind === "coverage") return (
                  <li key={item.href}>
                    <a href={item.href} target="_blank" rel="noreferrer" className="news-row group">
                      <span className="news-row__date t-label tabular pt-[0.4em]">{shortDate(item.date)}</span>
                      <span className="news-row__title block"><span className="t-h3 block">{item.title}</span><span className="mt-1.5 block text-sm font-semibold text-brass-ink">{item.source} <Arrow dir="out" /><span className="sr-only"> (opens in a new tab)</span></span><span className="mt-1.5 block text-[0.9375rem] leading-normal text-muted">{item.excerpt}</span></span>
                      <span className="news-row__thumb grid place-items-center text-brass-ink" aria-hidden="true"><Arrow dir="out" /></span>
                    </a>
                  </li>
                )
                const img = item.image ? media(item.image) : null
                return (
                  <li key={item.slug}>
                    <Link href={`/rdrcnews/${item.slug}/`} className="news-row group">
                      <span className="news-row__date t-label tabular pt-[0.4em]">{shortDate(item.date)}</span>
                      <span className="news-row__title block"><span className="t-h3 block">{item.title}</span>{item.excerpt ? <span className="clamp-2 mt-1.5 block text-[0.9375rem] leading-normal text-muted">{item.excerpt}</span> : null}</span>
                      <span className="news-row__thumb">{img ? <Image src={img.src} alt="" width={176} height={132} /> : null}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
