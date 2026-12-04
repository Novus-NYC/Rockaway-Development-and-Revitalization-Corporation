import Image from "next/image"
import Link from "next/link"
import { site, footerNav, footerMore } from "@/data/site"
import { Arrow, Seal, SocialIcon } from "./icons"

export default function Footer() {
  return (
    <footer className="bg-violet-deep text-paper">
      <div className="relative overflow-hidden bg-violet">
        <Seal className="pointer-events-none absolute -right-[12rem] -top-[10rem] w-[48rem] max-w-none text-[#36196b] opacity-70 max-md:-right-[17rem] max-md:top-0" />
        <div className="wrap relative grid gap-12 py-16 md:grid-cols-12 md:items-center md:gap-8 md:py-24">
          <div className="md:col-span-7">
            <Link href="/" className="group inline-flex max-w-2xl flex-wrap items-center gap-x-5 gap-y-2 text-brass-light" aria-label={`${site.name}, home`}>
              <span className="font-display text-[clamp(4.5rem,13vw,11rem)] leading-[0.8] tracking-[-0.06em]">RDRC</span>
              <span className="max-w-[16rem] text-lg font-semibold uppercase leading-tight tracking-wide sm:text-xl">Rockaway Development &amp; Revitalization Corporation</span>
            </Link>
          </div>
          <div className="md:col-span-5 lg:col-span-4 lg:col-start-9">
            <p className="t-label !text-brass-light">Get involved</p>
            <p className="serif-italic mt-4 text-[clamp(2rem,1.3rem+2vw,3.5rem)] leading-[1.08]">Building a stronger Rockaway together.</p>
            <Link href="/contact-us/" className="btn btn--light mt-7">Contact Us <Arrow /></Link>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="grid gap-8 py-8 lg:grid-cols-12 lg:items-center">
          <div className="grid gap-6 lg:col-span-9">
            <nav aria-label="Footer navigation" className="max-w-4xl">
              <ul className="flex flex-wrap gap-x-6 gap-y-1">
                {[...footerNav, ...footerMore].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-flex min-h-[44px] items-center text-sm font-semibold uppercase tracking-wide"><span className="draw">{link.label}</span></Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="grid gap-2 text-sm leading-relaxed sm:text-base">
              <a className="link break-all" href={`mailto:${site.email}`}>{site.email}</a>
              <a className="link" href={site.phone.href}>{site.phone.label}</a>
              <address><a className="link" href={site.address.mapUrl} target="_blank" rel="noreferrer">{site.address.street}, {site.address.city}, {site.address.state} {site.address.zip}</a></address>
              <p>Fax: {site.fax} · TTY/TDD: <a className="link" href={site.tty.href}>{site.tty.label}</a> · Voice Relay: <a className="link" href={site.voiceRelay.href}>{site.voiceRelay.label}</a></p>
            </div>
          </div>
          <Link href="/" aria-label={`${site.name}, home`} className="w-fit rounded-full bg-white p-3 lg:col-span-3 lg:justify-self-end">
            <Image src="/media/2018/09/rdrc-logo.webp" alt="" width={176} height={176} className="size-24 rounded-full sm:size-32 lg:size-44" />
          </Link>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/20 py-5 text-sm text-lilac">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <div className="flex flex-wrap items-center gap-x-6">
            <a href={site.newsletterUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center"><span className="draw">Newsletter Sign Up</span></a>
            <ul className="flex items-center">
              {site.social.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" aria-label={`RDRC on ${s.label}`} className="grid size-11 place-items-center rounded-full transition-colors hover:bg-white/10 hover:text-brass-light"><SocialIcon name={s.label} /></a></li>)}
            </ul>
            <a href="https://novusnyc.org" target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center text-brass-light"><span className="draw">Made by Novus</span></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
