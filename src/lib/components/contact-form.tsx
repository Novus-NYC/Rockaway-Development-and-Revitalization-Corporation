"use client"

import { useState, type FormEvent } from "react"
import { site } from "@/data/site"
import { Arrow } from "./icons"

const field = "mt-2 block w-full border border-line-strong bg-white px-4 py-3 text-ink outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass"

export default function ContactForm() {
  const [opened, setOpened] = useState(false)

  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const name = String(values.get("name") || "").trim()
    const email = String(values.get("email") || "").trim()
    const subject = String(values.get("subject") || "").trim()
    const message = String(values.get("message") || "").trim()
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <section aria-labelledby="contact-form-heading">
      <h2 id="contact-form-heading" className="t-h2">Send us a message</h2>
      <p className="mt-3 text-muted">Complete the form to open a message in your email app, then send it to RDRC.</p>
      <form onSubmit={prepareMessage} className="mt-6 grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-semibold">Name <span aria-hidden="true">*</span>
            <input className={field} name="name" autoComplete="name" required />
          </label>
          <label className="text-sm font-semibold">Email <span aria-hidden="true">*</span>
            <input className={field} name="email" type="email" autoComplete="email" required />
          </label>
        </div>
        <label className="text-sm font-semibold">Subject <span aria-hidden="true">*</span>
          <input className={field} name="subject" required />
        </label>
        <label className="text-sm font-semibold">Message <span aria-hidden="true">*</span>
          <textarea className={`${field} min-h-[9rem] resize-y`} name="message" required />
        </label>
        <p className="text-sm text-muted">* Required fields</p>
        <div><button type="submit" className="btn">Open email <Arrow /></button></div>
        {opened && <p role="status" className="text-sm text-muted">Your email app should open with your message. Send it from there, or email <a className="link" href={`mailto:${site.email}`}>{site.email}</a> directly.</p>}
      </form>
    </section>
  )
}
