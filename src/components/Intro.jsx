import { useLayoutEffect, useState } from "react"
import { site } from "../content"
import SplitText from "./SplitText"

function firstVisit() {
  try {
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !sessionStorage.getItem("intro")
  } catch {
    return false
  }
}

// A curtain with the name plays once per tab session. While html.intro is set, reveals that
// start get the --intro delay, so the hero animates in as the curtain lifts.
export default function Intro() {
  const [playing, setPlaying] = useState(firstVisit)

  useLayoutEffect(() => {
    if (!playing) return
    const root = document.documentElement
    root.classList.add("intro")
    try {
      sessionStorage.setItem("intro", "1")
    } catch {
      // Storage blocked: the intro just plays again next load.
    }
    const done = window.setTimeout(() => {
      root.classList.remove("intro")
      setPlaying(false)
    }, 2050)
    return () => {
      window.clearTimeout(done)
      root.classList.remove("intro")
    }
  }, [playing])

  if (!playing) return null

  return (
    <div aria-hidden="true" className="intro-curtain fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-canvas">
      <p className="intro-name sheen px-6 text-center font-display text-[clamp(2.25rem,7vw,5rem)] leading-none font-extrabold tracking-[-0.05em]">
        <SplitText text={site.name} />
      </p>
      <span className="intro-bar absolute bottom-0 left-0 h-0.5 w-full bg-linear-to-r from-white/10 via-white to-[#bad2ff]" />
    </div>
  )
}
