import Image from "next/image"
import Link from "next/link"
import Words from "./words"

type Crumb = { label: string; href?: string }

type Props = {
  title: string
  trail?: Crumb[]
  intro?: React.ReactNode
  image?: { src: string; alt: string; caption?: string; contain?: boolean }
  children?: React.ReactNode
}

const fallbackImage = { src: "/media/2019/05/home-slider-07.jpg", alt: "Dancers in bright carnival costumes parade down a Downtown Far Rockaway shopping street" }

/** Full-width page introduction, using the page's photograph behind its title. */
export default function PageHeader({ title, trail, intro, image, children }: Props) {
  const long = title.length > 26 || Math.max(...title.split(/\s+/).map((w) => w.length)) >= 11
  const background = image && !image.contain ? image : fallbackImage
  return (
    <header className="page-band page-hero text-paper">
      <Image src={background.src} alt={background.alt} fill sizes="100vw" className="page-hero__image" priority />
      <div className="page-hero__shade" aria-hidden="true" />
      <div className="wrap page-hero__content relative">
        <div className="max-w-[57rem]">
          {trail?.length ? (
            <p className="t-label flex flex-wrap gap-x-2" data-intro>
              {trail.map((c, i) => (
                <span key={c.label} className="flex items-center gap-x-2">
                  {c.href ? <Link href={c.href} className="-my-3 inline-flex min-h-[44px] items-center"><span className="draw">{c.label}</span></Link> : c.label}
                  {i < trail.length - 1 ? <span aria-hidden="true" className="opacity-70">/</span> : null}
                </span>
              ))}
            </p>
          ) : null}
          <h1 className="mt-5 font-display text-paper [hyphens:manual]" style={{ "--i": 1, fontSize: long ? "var(--t-h1-long)" : "var(--t-h1)", lineHeight: long ? 0.98 : 0.9, letterSpacing: "-0.032em" } as React.CSSProperties} data-intro="words">
            <Words text={title} />
          </h1>
          {intro ? <div className="t-lede mt-7 max-w-[40rem] text-paper/90" data-intro style={{ "--i": 2 } as React.CSSProperties}>{intro}</div> : null}
          {children ? <div className="mt-8" data-intro style={{ "--i": 3 } as React.CSSProperties}>{children}</div> : null}
        </div>
        {image?.caption && !image.contain ? <p className="page-hero__caption t-small mt-8 text-paper/80">{image.caption}</p> : null}
      </div>
    </header>
  )
}
