import { useEffect, useRef } from "react"

// One pointer listener drives the cursor and every hover effect: [data-pointer] elements get the
// pointer position as CSS vars (spotlight, tilt, parallax) and [data-magnetic] ones lean toward it.
export default function GlassCursor() {
  const cursor = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)")
    if (!fine.matches) return
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const node = cursor.current
    const root = document.documentElement
    let x = 0
    let y = 0
    let cx = 0
    let cy = 0
    let scale = 1
    let current = 1
    let pressed = false
    let visible = false
    let frame = 0
    let magnet = null
    let magnetBox = null

    const release = () => {
      if (magnet) magnet.style.transform = ""
      magnet = null
    }

    const onMove = (event) => {
      x = event.clientX
      y = event.clientY
      if (!visible) {
        visible = true
        cx = x
        cy = y
        node.style.opacity = "1"
        root.classList.add("has-glass-cursor")
      }

      const target = event.target instanceof Element ? event.target : null
      const interactive = target?.closest("a, button, .tagline")
      const chip = !interactive && target?.closest(".chip")
      scale = interactive ? 2.15 : chip ? 1.5 : 1
      node.classList.toggle("is-clear", Boolean(interactive || chip))

      for (let el = target?.closest("[data-pointer]"); el; el = el.parentElement?.closest("[data-pointer]")) {
        const box = el.getBoundingClientRect()
        el.style.setProperty("--mx", `${x - box.left}px`)
        el.style.setProperty("--my", `${y - box.top}px`)
        el.style.setProperty("--px", ((x - box.left) / box.width - 0.5).toFixed(3))
        el.style.setProperty("--py", ((y - box.top) / box.height - 0.5).toFixed(3))
      }

      const next = still ? null : (target?.closest("[data-magnetic]") ?? null)
      if (next !== magnet) {
        release()
        magnet = next
        // Measured once on entry: the pull itself moves the element's box.
        magnetBox = magnet?.getBoundingClientRect()
      }
      if (magnet) {
        const dx = x - magnetBox.left - magnetBox.width / 2
        const dy = y - magnetBox.top - magnetBox.height / 2
        magnet.style.transform = `translate3d(${dx * 0.3}px, ${dy * 0.4}px, 0)`
      }
    }

    const onLeave = () => {
      visible = false
      node.style.opacity = "0"
      release()
    }
    const onDown = () => {
      pressed = true
    }
    const onUp = () => {
      pressed = false
    }

    const tick = () => {
      cx += (x - cx) * 0.22
      cy += (y - cy) * 0.22
      current += (scale * (pressed ? 0.82 : 1) - current) * 0.2
      const size = 46 * current
      node.style.width = `${size}px`
      node.style.height = `${size}px`
      node.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onDown)
    window.addEventListener("pointerup", onUp)
    root.addEventListener("pointerleave", onLeave)
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointerup", onUp)
      root.removeEventListener("pointerleave", onLeave)
      release()
      root.classList.remove("has-glass-cursor")
    }
  }, [])

  return (
    <div ref={cursor} aria-hidden="true" className="glass-cursor" />
  )
}
