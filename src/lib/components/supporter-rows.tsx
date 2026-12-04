"use client"

import Image from "next/image"
import { useState } from "react"
import { media } from "@/lib/media"

type Supporter = { name: string; logo: string; href: string }

export default function SupporterRows({ supporters }: { supporters: Supporter[] }) {
  const [paused, setPaused] = useState(false)
  const perRow = Math.ceil(supporters.length / 3)
  const rows = [supporters.slice(0, perRow), supporters.slice(perRow, perRow * 2), supporters.slice(perRow * 2)].filter((row) => row.length)

  return (
    <div className="supporters" data-paused={paused}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-2xl text-muted">We are grateful to the organizations and institutions that support RDRC&apos;s work in the Rockaways.</p>
        <button type="button" onClick={() => setPaused(!paused)} aria-pressed={paused} className="supporters__pause inline-flex min-h-[44px] items-center border border-line-strong px-4 text-sm font-semibold text-violet">
          {paused ? "Resume scrolling" : "Pause scrolling"}
        </button>
      </div>
      <div className="grid gap-3">
        {rows.map((row, index) => (
          <div key={row[0].name} className="supporters__viewport" aria-label={`Supporters row ${index + 1}`}>
            <div className="supporters__track">
              {[false, true].map((duplicate) => (
                <ul key={String(duplicate)} className="supporters__group" aria-hidden={duplicate || undefined}>
                  {row.map((s) => {
                    const m = media(s.logo)
                    return (
                      <li key={s.logo} className="supporters__item">
                        <a href={s.href} target="_blank" rel="noopener noreferrer" className="logo-tile" tabIndex={duplicate ? -1 : undefined} aria-label={`${s.name} (opens in a new tab)`}>
                          <Image src={m.src} alt="" width={220} height={Math.round((220 * m.h) / m.w)} />
                        </a>
                      </li>
                    )
                  })}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
