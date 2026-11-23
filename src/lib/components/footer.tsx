import Image from "next/image"
import Link from "next/link"
import { site, type NavLink } from "@/data/site"
import { Arrow, Seal, SocialIcon } from "./icons"
import Words from "./words"

// The same pages as the rdrc.org footer menu, grouped so they can be scanned.
const groups: { title: string; links: NavLink[] }[] = [
  {
    title: "Programs",
    links: [
      { label: "Youth Services", href: "/youth-services/" },
      { label: "Workforce Development", href: "/workforce-development/" },
      { label: "Neighborhood Preservation", href: "/neighborhood-preservation/" },
      { label: "Commercial Revitalization", href: "/commercial-revitalization/" },
      { label: "SEQBI", href: "/seqbi/" },
    ],
  },
  {
    title: "RDRC",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about-us/" },
      { label: "RDRC News", href: "/rdrcnews/" },
      { label: "Our Supporters", href: "/our-supporters/" },
      { label: "Contact Us", href: "/contact-us/" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Business Resource Center", href: "/business-resource-center/" },
      { label: "Applications", href: "/applications/" },
      { label: "Corporate Compliance", href: "/corporate-compliance/" },
    ],
  },
]

/** The close of every page: how to reach RDRC, lettered as big as the page titles, then the
 *  mission, the pages in three groups, and the small print. */
export default function Footer() {
  return (
    <footer className="relative overflow-clip bg-violet text-paper">
      <Seal className="pointer-events-none absolute -right-[16vw] top-[6rem] w-[62vw] max-w-[56rem] text-[#36196b] max-md:-right-[40vw] max-md:top-[10rem] max-md:w-[120vw]" />

      <div className="wrap relative pt-[var(--s-normal)]">
        {/* Reach us: the number and the address, big enough to tap from across the room. */}
        <div className="grid12 items-end gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <h2 className="t-label !text-brass-light">Call RDRC</h2>
            <a
              href={site.phone.href}
              className="tabular mt-1 block w-fit py-2 font-display text-[clamp(3rem,1.2rem+7.6vw,7.75rem)] leading-[0.88] tracking-[-0.04em] text-brass-light transition-colors hover:text-paper"
            >
              {site.phone.label}
            </a>
            <address className="mt-7">
              <a href={site.address.mapUrl} target="_blank" rel="noreferrer" className="group inline-block font-display text-[clamp(1.5rem,1rem+1.8vw,2.625rem)] leading-[1.08] tracking-[-0.02em]">
                <span className="draw">{site.address.street}</span>
                <br />
                <span className="draw">
                  {site.address.city}, {site.address.state} {site.address.zip}
                </span>{" "}
                <Arrow dir="out" className="text-[0.6em] text-brass-light" />
                <span className="sr-only"> (map, opens in a new tab)</span>
              </a>
            </address>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <p className="mission serif-italic text-[clamp(1.25rem,1.05rem+0.7vw,1.625rem)] leading-[1.3] text-paper">
              <Words text={`Founded in ${site.founded}, the mission of RDRC is “${site.mission.replace(/\.$/, "")}.”`} />
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={site.donateUrl} className="btn btn--light">
                Donate <Arrow />
              </Link>
              <a href={site.newsletterUrl} target="_blank" rel="noreferrer" className="btn btn--ghost">
                Newsletter Sign Up <Arrow dir="out" />
              </a>
            </div>
          </div>
        </div>

        {/* The pages, in three groups, and the other ways to reach RDRC. */}
        <div className="mt-[var(--s-normal)] grid gap-x-[var(--gutter)] gap-y-10 border-t border-white/20 pt-10 grid-cols-2 lg:grid-cols-12">
          {groups.map((g, i) => (
            <nav key={g.title} aria-label={`Footer: ${g.title}`} className={i === 0 ? "col-span-2 sm:col-span-1 lg:col-span-3" : i === 1 ? "lg:col-span-2" : "lg:col-span-3"}>
              <h2 className="t-label !text-brass-light">{g.title}</h2>
              <ul className="mt-3 grid">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-[44px] items-center text-[1.0625rem] leading-snug">
                      <span className="draw">{l.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 sm:col-span-1 lg:col-span-4">
            <h2 className="t-label !text-brass-light">Contact</h2>
            <dl className="tabular mt-3 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-5">
              <dt className="text-lilac">Email</dt>
              <dd>
                <a href={`mailto:${site.email}`} className="tap inline-flex min-h-[44px] items-center">
                  <span className="link">{site.email}</span>
                </a>
              </dd>
              <dt className="text-lilac">Fax</dt>
              <dd className="py-2.5">{site.fax}</dd>
              <dt className="text-lilac">TTY/TDD</dt>
              <dd>
                <a href={site.tty.href} className="tap inline-flex min-h-[44px] items-center">
                  <span className="link">{site.tty.label}</span>
                </a>
              </dd>
              <dt className="text-lilac">Voice Relay</dt>
              <dd>
                <a href={site.voiceRelay.href} className="tap inline-flex min-h-[44px] items-center">
                  <span className="link">{site.voiceRelay.label}</span>
                </a>
              </dd>
            </dl>
            <ul className="-ml-3 mt-5 flex items-center">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" aria-label={`RDRC on ${s.label}`} className="grid size-11 place-items-center rounded-full text-paper transition-colors hover:bg-white/10 hover:text-brass-light">
                    <SocialIcon name={s.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/20 py-5 text-[0.875rem] text-lilac">
          <p className="flex items-center gap-3">
            <Image src="/media/2018/09/rdrc-logo.webp" alt="" width={72} height={72} className="size-9 rounded-full bg-white" />
            <span>
              {site.name} © {new Date().getFullYear()}
            </span>
          </p>
          <a href="https://novusnyc.org" target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center text-[#F6B78D]">
            <span className="draw">Made by Novus</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
