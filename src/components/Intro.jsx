import { useEffect } from "react"
import { site } from "../content"
import SplitText from "./SplitText"

// A curtain with the name plays once per tab session. The inline script in index.html sets html.intro
// before first paint (so prerendered markup stays identical for hydration); CSS shows the curtain only
// then, and while it is set, reveals that start get the --intro delay so the hero animates in as it lifts.
export default function Intro() {
  useEffect(() => {
    const root = document.documentElement
    if (!root.classList.contains("intro")) return
    const done = window.setTimeout(() => root.classList.remove("intro"), 2050)
    return () => window.clearTimeout(done)
  }, [])

  return (
    <div aria-hidden="true" className="intro-curtain fixed inset-0 z-[100] place-items-center overflow-hidden bg-canvas">
      <p className="intro-name sheen px-6 text-center font-display text-[clamp(2.25rem,7vw,5rem)] leading-none font-extrabold tracking-[-0.05em]">
        <SplitText text={site.name} />
      </p>
      <span className="intro-bar absolute bottom-0 left-0 h-0.5 w-full bg-linear-to-r from-white/10 via-white to-[#bad2ff]" />
    </div>
  )
}
