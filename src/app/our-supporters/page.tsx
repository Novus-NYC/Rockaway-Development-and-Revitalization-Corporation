import type { Metadata } from "next"
import PageHeader from "@/lib/components/page-header"
import Related from "@/lib/components/related"
import SupporterRows from "@/lib/components/supporter-rows"
import supporters from "@/content/supporters.json"

export const metadata: Metadata = {
  title: "Our Supporters",
  description: "The companies, agencies, schools and institutions that support the work of the Rockaway Development & Revitalization Corporation.",
}

type Supporter = { name: string; logo: string; href: string }

export default function Page() {
  return (
    <>
      <PageHeader
        title="Our Supporters"
        image={{ src: "/media/2019/05/home-slider-07.jpg", alt: "Dancers in bright carnival costumes parade down a Downtown Far Rockaway shopping street" }}
      />
      <div className="wrap border-t border-line pb-[var(--s-normal)] pt-[var(--s-tight)]">
        <SupporterRows supporters={supporters as Supporter[]} />
      </div>
      <Related title="More about RDRC" links={[{ label: "About Us", href: "/about-us/" }, { label: "Contact Us", href: "/contact-us/" }]} />
    </>
  )
}
