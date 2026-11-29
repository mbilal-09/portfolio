import { useEffect } from "react"
import Lenis from "lenis"

export default function SmoothScroll() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (motion.matches) return

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      smoothWheel: true,
      anchors: true,
      wheelMultiplier: 0.95,
    })

    // Lenis animates in-page anchor clicks but leaves the browser's own jump in place, so the page
    // flashes to the target for a frame and back; that flash also misleads the nav's active pill.
    const onClick = (event) => {
      if (event.target instanceof Element && event.target.closest('a[href^="#"]')) event.preventDefault()
    }
    window.addEventListener("click", onClick)

    return () => {
      window.removeEventListener("click", onClick)
      lenis.destroy()
    }
  }, [])

  return null
}
