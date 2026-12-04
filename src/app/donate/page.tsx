import type { Metadata } from "next"
import Link from "next/link"
import PageHeader from "@/lib/components/page-header"
import { Arrow } from "@/lib/components/icons"
import { site } from "@/data/site"

export const metadata: Metadata = {
  title: "Donate",
  description: "Support the Rockaway Development & Revitalization Corporation and its work in the Rockaways.",
}

const methods = ["Zelle", "Cash App", "Online donation"]

export default function DonatePage() {
  return (
    <>
      <PageHeader title="Support RDRC" intro={<p>Help support RDRC&apos;s work in the Rockaways.</p>} />
      <section className="wrap grid12 gap-y-8 py-[var(--s-normal)]" aria-labelledby="ways-to-give">
        <div className="col-span-12 lg:col-span-4">
          <h2 id="ways-to-give" className="t-h2">Ways to give</h2>
          <p className="mt-4 max-w-sm text-muted">Donation details are coming soon. Please contact us for current ways to support RDRC.</p>
          <Link href="/contact-us/" className="btn mt-6">Contact Us <Arrow /></Link>
        </div>
        <ul className="col-span-12 border-t border-line lg:col-span-7 lg:col-start-6">
          {methods.map((method) => (
            <li key={method} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-line py-6">
              <h3 className="t-h3">{method}</h3>
              <p className="text-sm text-muted">Details coming soon</p>
            </li>
          ))}
        </ul>
        <p className="col-span-12 text-muted lg:col-span-7 lg:col-start-6">Questions? Email <a className="link" href={`mailto:${site.email}`}>{site.email}</a> or call <a className="link tabular" href={site.phone.href}>{site.phone.label}</a>.</p>
      </section>
    </>
  )
}
