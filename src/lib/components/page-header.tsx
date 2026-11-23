import Link from "next/link"
import { media } from "@/lib/media"
import Photo from "./photo"
import Words from "./words"

type Crumb = { label: string; href?: string }

type Props = {
  title: string
  /** Where this page sits: shown as a small trail above the title. */
  trail?: Crumb[]
  intro?: React.ReactNode
  image?: { src: string; alt: string; caption?: string; contain?: boolean }
  children?: React.ReactNode
}

/** Title block shared by the inner pages: a violet band with the title lettered big, and the
 *  page's own photograph hanging off the bottom of the band onto the paper below. */
export default function PageHeader({ title, trail, intro, image, children }: Props) {
  // Long titles, or titles with a long word ("Requirements", "Revitalization"), take the smaller size
  // so no word is ever split across lines.
  const long = title.length > 26 || Math.max(...title.split(/\s+/).map((w) => w.length)) >= 11
  // Large originals take a tall crop; the small 640px header photographs keep their own shape.
  const big = image ? media(image.src).w >= 1100 : false
  return (
    <header className="page-band text-paper" data-hang={image ? "" : undefined}>
      <div className={`wrap grid12 items-end gap-y-10 pt-[clamp(2.5rem,6vw,5.5rem)] ${image ? "" : "pb-[clamp(3rem,6vw,5.5rem)]"}`}>
        <div className={`col-span-12 ${image ? "lg:col-span-7 lg:pb-[calc(var(--hang)+clamp(2rem,4vw,3.5rem))]" : "lg:col-span-11"}`}>
          {trail?.length ? (
            <p className="t-label flex flex-wrap gap-x-2" data-intro>
              {trail.map((c, i) => (
                <span key={c.label} className="flex items-center gap-x-2">
                  {c.href ? (
                    <Link href={c.href} className="-my-3 inline-flex min-h-[44px] items-center">
                      <span className="draw">{c.label}</span>
                    </Link>
                  ) : (
                    c.label
                  )}
                  {i < trail.length - 1 ? <span aria-hidden="true" className="opacity-70">/</span> : null}
                </span>
              ))}
            </p>
          ) : null}
          <h1
            className="mt-5 font-display text-paper [hyphens:manual]"
            style={{ "--i": 1, fontSize: long ? "var(--t-h1-long)" : "var(--t-h1)", lineHeight: long ? 0.98 : 0.9, letterSpacing: "-0.032em" } as React.CSSProperties}
            data-intro="words"
          >
            <Words text={title} />
          </h1>
          {intro ? (
            <div className="t-lede mt-7 max-w-[40rem] text-paper/90" data-intro style={{ "--i": 2 } as React.CSSProperties}>
              {intro}
            </div>
          ) : null}
          {children ? (
            <div className="mt-8" data-intro style={{ "--i": 3 } as React.CSSProperties}>
              {children}
            </div>
          ) : null}
        </div>
        {image ? (
          <Photo
            src={image.src}
            alt={image.alt}
            caption={image.caption}
            ratio={image.contain ? undefined : big ? "5 / 4" : "3 / 2"}
            sizes="(min-width: 1024px) 36vw, 92vw"
            intro
            parallax
            contain={image.contain}
            frameClassName={image.contain ? "bg-white" : big ? "max-lg:!aspect-[3/2]" : ""}
            className="col-span-12 sm:col-span-9 lg:col-span-5"
          />
        ) : null}
      </div>
    </header>
  )
}
