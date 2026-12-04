import localFont from "next/font/local"

// Fraunces and Switzer are self-hosted from src/fonts.
// The upright cuts are preloaded; the italics load only on pages that set italic text.
export const fraunces = localFont({
  src: [{ path: "../fonts/fraunces-600-normal.woff2", weight: "400", style: "normal" }],
  variable: "--font-fraunces",
  display: "swap",
})

export const frauncesItalic = localFont({
  src: [{ path: "../fonts/fraunces-500-italic.woff2", weight: "400", style: "italic" }],
  variable: "--font-fraunces-italic",
  display: "swap",
  preload: false,
})

export const switzer = localFont({
  src: [
    { path: "../fonts/switzer-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/switzer-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/switzer-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-switzer",
  display: "swap",
})

export const switzerItalic = localFont({
  src: [{ path: "../fonts/switzer-400-italic.woff2", weight: "400", style: "italic" }],
  variable: "--font-switzer-italic",
  display: "swap",
  preload: false,
})
