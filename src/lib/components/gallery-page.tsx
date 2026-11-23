import Image from "next/image"
import PageHeader from "./page-header"
import Related from "./related"
import { Blocks } from "./rich"
import Zoom from "./zoom"
import type { Block } from "@/lib/content"
import { media } from "@/lib/media"

/** The two SYEP 2019 pages: a paragraph and a set of photographs that open at full size. */
export default function GalleryPage({ title, blocks, image, subject, related }: { title: string; blocks: Block[]; image: { src: string; alt: string }; subject: string; related?: { label: string; href: string }[] }) {
  const photos = blocks.filter((b) => b.t === "img")
  const text = blocks.filter((b) => b.t !== "img")
  return (
    <>
      <PageHeader title={title} trail={[{ label: "Areas of focus" }, { label: "Youth Services", href: "/youth-services/" }]} image={image} />
      <div className="wrap grid12 gap-y-10 border-t border-line pb-[var(--s-normal)] pt-[var(--s-tight)]">
        <div className="prose t-lede col-span-12 lg:col-span-7 lg:col-start-4" data-reveal>
          <Blocks blocks={text} />
        </div>
        <ul className="gallery col-span-12">
          {photos.map((b, i) => {
            if (b.t !== "img") return null
            const m = media(b.src)
            const alt = `${subject}, photograph ${i + 1} of ${photos.length}`
            // Every sixth photograph is set large, so the set reads as a spread rather than a grid of stamps.
            const big = i % 6 === 0
            return (
              <li key={b.src + i} className={big ? "gallery__big" : undefined}>
                <Zoom src={m.src} w={m.w} h={m.h} alt={alt} className="block size-full">
                  <span className={`frame settle ${big ? "aspect-[4/3] sm:aspect-auto sm:h-full" : "aspect-[4/3]"}`}>
                    <Image src={m.src} alt={alt} width={big ? 900 : 420} height={Math.round(((big ? 900 : 420) * m.h) / m.w)} sizes={big ? "(min-width: 640px) 50vw, 92vw" : "(min-width: 1024px) 24vw, 46vw"} />
                  </span>
                </Zoom>
              </li>
            )
          })}
        </ul>
      </div>
      {related ? <Related title="More in Youth Services" links={related} /> : null}
    </>
  )
}
