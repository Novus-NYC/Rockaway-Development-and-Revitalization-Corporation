import Image from "next/image"
import Link from "next/link"
import EventsCalendar from "@/lib/components/events-calendar"
import HeroSequence from "@/lib/components/hero-sequence"
import HeroWaves from "@/lib/components/hero-waves"
import { Arrow, Seal } from "@/lib/components/icons"
import { Rich } from "@/lib/components/rich"
import Words from "@/lib/components/words"
import { events } from "@/data/events"
import { areas, site } from "@/data/site"
import { posts, shortDate, type Block, type Inline } from "@/lib/content"
import { media } from "@/lib/media"
import about from "@/content/pages/about-us.json"

// The four captioned photographs from the rdrc.org home page.
const slides = [
  { src: "/media/2019/04/home-slider-01.jpg", caption: "RDRC Youth Volunteer to Spruce Up Beach 20th - June 2018" },
  { src: "/media/2019/04/home-slider-02.jpg", caption: "Rockaways Lights of Hope Tree Lighting Ceremony @ The Beach 20th Street Plaza - December 2018" },
  { src: "/media/2019/04/home-slider-03.jpg", caption: "RDRC hosts Press Conference Announcing Winner of the Beach 21st Street Development Project - June 2018" },
  { src: "/media/2019/04/home-slider-04.jpg", caption: "2nd Annual Rockaways Caribbean Carnival Parade Co-Sponsored by RDRC - August 2018" },
].map((s) => ({ ...media(s.src), caption: s.caption }))

// One photograph per area of focus, from RDRC's own pages. `focus` is the point the crop keeps.
const areaImages: Record<string, { src: string; alt: string; focus: string }> = {
  "/youth-services/": { src: "/media/2019/10/IMG_9341.jpg", alt: "Young people from the summer program standing together on the grass by the Rockaway dunes", focus: "45% 45%" },
  "/workforce-development/": { src: "/media/home/area-workforce-development.webp", alt: "A student at a computer in the learning lab", focus: "50% 45%" },
  "/neighborhood-preservation/": { src: "/media/home/area-neighborhood-preservation.jpg", alt: "A housing workshop in session", focus: "50% 50%" },
  "/commercial-revitalization/": { src: "/media/home/area-commercial-revitalization.jpg", alt: "A commercial building on a Downtown Far Rockaway corner", focus: "50% 40%" },
}

// The areas sit like banners at different heights: big and wide, then tall and lower, and back.
const areaLayout = [
  { cls: "lg:col-span-7", ratio: "aspect-[4/3]" },
  { cls: "lg:col-span-5 lg:mt-[clamp(6rem,14vw,13rem)]", ratio: "aspect-[4/5]" },
  { cls: "lg:col-span-5 lg:-mt-[clamp(4rem,13vw,12rem)]", ratio: "aspect-[4/5]" },
  { cls: "lg:col-span-7 lg:mt-[clamp(3rem,8vw,8rem)]", ratio: "aspect-[4/3]" },
]

const plaza = media("/media/2019/05/contact-us-header.jpg")
const dycd = media("/media/2019/05/NYC-DYCDLogo.webp")

// The About Us story, verbatim from the About page.
const story = (about as Block[]).find((b): b is { t: "p"; c: Inline[] } => b.t === "p")!

// The latest posts, one per flyer (the gala was announced twice with the same flyer).
const latest = posts.filter((p, i, all) => all.findIndex((q) => (q.image ?? q.slug) === (p.image ?? p.slug)) === i).slice(0, 4)

export default function HomePage() {
  const [lead, ...rest] = latest
  const leadImg = lead.image ? media(lead.image) : null
  return (
    <>
      {/* 1. The name, lettered at street scale on the seal's violet. The photographs hang off
          the bottom of the band onto the paper below. */}
      <section className="home-hero relative overflow-clip text-paper">
        <HeroWaves />
        <Seal className="hero-seal pointer-events-none absolute -right-[14vw] -top-[10vw] w-[60vw] max-w-[56rem] text-[#36196b] max-lg:-right-[45vw] max-lg:top-[2rem] max-lg:w-[120vw]" />
        <div className="home-hero__content wrap relative grid12 items-center gap-y-4">
          <div className="col-span-12 lg:col-span-6" data-intro style={{ "--i": 2 } as React.CSSProperties}>
            <h1 className="font-display" data-intro="words">
              <span className="home-hero__name block text-brass-light tracking-[-0.045em]">
                <Words text="Rockaway" />
              </span>
              <span className="home-hero__subtitle mt-2 block max-w-[17em] tracking-[-0.025em]">
                <Words text="Development & Revitalization Corporation" start={1} />
              </span>
            </h1>
            <blockquote className="home-hero__quote mt-5">
              <p className="serif-italic leading-[1.14] tracking-[-0.012em]">
                &ldquo;Our goal is to revitalize our community by investing in its most precious resource, people&hellip;&rdquo;
              </p>
              <footer className="mt-3 flex items-center gap-4">
                <span aria-hidden="true" className="h-px w-10 bg-brass-light" />
                <cite className="not-italic text-lilac">Kevin Alexander, President &amp; CEO</cite>
              </footer>
            </blockquote>
            <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
              <Link href="/contact-us/" className="btn btn--light">Contact Us <Arrow /></Link>
              <a href={site.phone.href} className="link tabular inline-flex min-h-[44px] items-center text-[1.0625rem]">{site.phone.label}</a>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <HeroSequence slides={slides} />
          </div>
        </div>
      </section>

      {/* 2. Areas of focus: four big photographs set at different heights, each name lettered on
          a plate that overlaps the photograph's lower edge. */}
      <section className="bg-paper pb-[var(--s-open)] pt-[var(--s-normal)]" aria-labelledby="areas-heading">
        <div className="wrap">
          <h2 id="areas-heading" className="t-h1" data-reveal="wipe">
            <span className="wipe">Areas of focus</span>
          </h2>
          <ul className="grid12 mt-[clamp(2rem,3.5vw,3rem)] gap-y-[clamp(2.5rem,4vw,3.5rem)]">
            {areas.map((a, i) => {
              const { src, alt, focus } = areaImages[a.href]
              const img = media(src)
              const l = areaLayout[i]
              return (
                <li key={a.href} className={`col-span-12 sm:col-span-6 ${l.cls}`}>
                  <Link href={a.href} className="plate-link group block">
                    <span className={`unmask block ${l.ratio}`}>
                      <Image src={img.src} alt={alt} width={img.w} height={img.h} sizes="(min-width: 1024px) 56vw, (min-width: 640px) 46vw, 92vw" style={{ objectPosition: focus }} />
                    </span>
                    <span className="plate">
                      <span className="plate__name">{a.label}</span>
                      <Arrow className="plate__arrow" />
                    </span>
                  </Link>
                  {a.children?.length ? (
                    <ul className="mt-3 flex flex-wrap gap-x-6 text-[0.9375rem] text-muted">
                      {a.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="draw inline-flex min-h-[44px] items-center hover:text-violet">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* 3. Since 1978, on the brass's light gold. The plaza photograph breaks out of the band. */}
      <section className="relative z-10 bg-brass-light text-violet" aria-labelledby="about-heading">
        <div className="wrap grid12 items-center gap-y-12 pt-[var(--s-normal)] lg:pb-[var(--s-normal)]">
          <div className="col-span-12 lg:col-span-6">
            <p className="tabular font-display text-[clamp(5.5rem,2rem+13vw,14rem)] leading-[0.78] tracking-[-0.05em]" data-reveal>
              {site.founded}
            </p>
            <h2 id="about-heading" className="t-h2 mt-6" data-reveal>
              About Us
            </h2>
            <p className="mt-5 max-w-[38rem] text-[1.0625rem] leading-[1.65] text-ink" data-reveal>
              <Rich c={story.c} />
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3" data-reveal>
              <Link href="/about-us/" className="btn">
                About Us <Arrow />
              </Link>
              <Link href="/about-us/our-history/" className="group link inline-flex min-h-[44px] items-center gap-2 font-medium">
                Our History <Arrow />
              </Link>
            </div>
          </div>
          <figure className="col-span-12 -mx-[var(--margin)] sm:mx-0 lg:col-span-6 lg:-mt-[calc(var(--s-normal)+clamp(3rem,6vw,6rem))]">
            <span className="unmask block aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image src={plaza.src} alt="A crowd at a summer festival on the plaza: rows of chairs, vendor tents and trees" width={plaza.w} height={plaza.h} sizes="(min-width: 1024px) 44vw, 100vw" style={{ objectPosition: "38% 50%" }} />
            </span>
          </figure>
        </div>
      </section>

      {/* 4. The latest news, as a ledger: the newest with its flyer, the rest as lines. */}
      <section className="bg-mist pb-[var(--s-normal)] pt-[var(--s-normal)]" aria-labelledby="news-heading">
        <div className="wrap">
          <div className="grid12 items-end gap-y-4">
            <h2 id="news-heading" className="t-h1 col-span-12 lg:col-span-6" data-reveal="wipe">
              <span className="wipe">RDRC News</span>
            </h2>
            <div className="col-span-12 lg:col-span-6 lg:text-right">
              <Link href="/rdrcnews/" className="group link inline-flex min-h-[44px] items-center gap-2 font-medium text-violet">
                All {posts.length} posts <Arrow />
              </Link>
            </div>
          </div>
          <div className="grid12 mt-[clamp(2rem,4vw,3.5rem)] gap-y-10">
            <Link href={`/rdrcnews/${lead.slug}/`} className="group col-span-12 grid content-start gap-5 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1" data-reveal>
              {leadImg ? (
                <span className="frame block aspect-[4/3] bg-white">
                  <Image src={leadImg.src} alt="" width={leadImg.w} height={leadImg.h} sizes="(min-width: 1024px) 44vw, (min-width: 640px) 46vw, 92vw" className="transition-[scale] duration-700 ease-restore group-hover:scale-[1.03]" style={{ objectFit: "contain" }} />
                </span>
              ) : null}
              <span>
                <span className="t-label tabular">{shortDate(lead.date)}, {lead.date.slice(0, 4)}</span>
                <span className="mt-2 block font-display text-[clamp(1.75rem,1.2rem+1.8vw,3rem)] leading-[1.04] tracking-[-0.02em] text-violet">
                  <span className="draw">{lead.title}</span>
                </span>
                {lead.excerpt ? <span className="clamp-2 mt-3 block text-muted">{lead.excerpt}</span> : null}
              </span>
            </Link>
            <ul className="col-span-12 border-b border-line-strong lg:col-span-5 lg:col-start-8">
              {rest.map((p, i) => (
                <li key={p.slug} className="border-t border-line-strong" data-reveal style={{ "--i": i } as React.CSSProperties}>
                  <Link href={`/rdrcnews/${p.slug}/`} className="group grid gap-1.5 py-6">
                    <span className="t-label tabular">{shortDate(p.date)}, {p.date.slice(0, 4)}</span>
                    <span className="t-h3">
                      <span className="draw">{p.title}</span>
                    </span>
                    {p.excerpt ? <span className="clamp-2 text-[0.9375rem] text-muted">{p.excerpt}</span> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Events (the calendar only once there are events to show), then the funders and
          equal-opportunity notice. */}
      <section className="bg-paper" aria-labelledby="events-heading">
        <div className="wrap grid12 gap-y-6 py-[var(--s-normal)]">
          <div className="col-span-12 lg:col-span-4">
            <h2 id="events-heading" className="t-h2" data-reveal="wipe">
              <span className="wipe">Events</span>
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8" data-reveal>
            {events.length ? (
              <EventsCalendar events={events} />
            ) : (
              <p className="border-t border-line-strong pt-5 font-display text-[clamp(1.5rem,1.1rem+1.2vw,2.25rem)] leading-tight text-muted">No Events</p>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-mist" aria-labelledby="opportunity-heading">
        <div className="wrap py-[var(--s-normal)]">
          <div className="grid12 items-start gap-y-8">
            <div className="col-span-12 lg:col-span-5" data-reveal>
              <p className="t-label">Opportunity for our community</p>
              <h2 id="opportunity-heading" className="t-h2 mt-3 max-w-[12em]">Building pathways to work and learning.</h2>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                <span className="shrink-0 bg-white p-3 shadow-[inset_0_0_0_1px_var(--line)]">
                  <Image src={dycd.src} alt="NYC Department of Youth & Community Development" width={Math.round((72 * dycd.w) / dycd.h)} height={72} className="h-[4.5rem] w-auto" />
                </span>
                <ul className="t-label flex flex-wrap gap-x-5 gap-y-2">
                  <li>Workforce Connect</li>
                  <li>Learn &amp; Earn</li>
                </ul>
              </div>
            </div>
            <div className="col-span-12 grid gap-6 sm:grid-cols-2 lg:col-span-7" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <div className="border-t border-line-strong pt-4">
                <h3 className="t-h3">Youth learning &amp; experience</h3>
                <p className="mt-3 text-muted">Youth Leaders Learn &amp; Earn helps high school students prepare for life after graduation through workshops, community service, field trips and internships.</p>
                <Link href="/youth-services/#rockaway-youth-leaders-learn-and-earn-program" className="link mt-4 inline-flex min-h-[44px] items-center gap-2 font-medium text-violet">Explore youth services <Arrow /></Link>
              </div>
              <div className="border-t border-line-strong pt-4">
                <h3 className="t-h3">Workforce development</h3>
                <p className="mt-3 text-muted">RDRC offers job readiness training, employment placement assistance and computer skills training for local residents.</p>
                <Link href="/workforce-development/" className="link mt-4 inline-flex min-h-[44px] items-center gap-2 font-medium text-violet">Explore workforce services <Arrow /></Link>
              </div>
            </div>
          </div>
          <div className="mt-10 grid12 gap-y-4 border-t border-line-strong pt-7" data-reveal>
            <h3 className="t-label col-span-12 lg:col-span-5">Equal opportunity &amp; accessibility</h3>
            <div className="col-span-12 lg:col-span-7">
              <p><strong className="font-semibold text-violet">RDRC is an equal opportunity organization/program.</strong> Auxiliary aids and services are available upon request to individuals with disabilities.</p>
              <p className="tabular mt-2 text-muted">
                <span className="whitespace-nowrap">TTY: <a href={site.tty.href} className="link inline-block py-2">1-800-662-1220</a></span>{" "} / {" "}
                <span className="whitespace-nowrap">Voice Relay: <a href={site.voiceRelay.href} className="link inline-block py-2">1-800-421-1220</a></span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
