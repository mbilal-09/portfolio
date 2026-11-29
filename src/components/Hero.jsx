import { useEffect, useRef, useState } from "react"
import { site } from "../content"
import Reveal from "./Reveal"
import Roll from "./Roll"
import SplitText from "./SplitText"

const stats = [
  { value: 3, label: "Years building" },
  { value: site.work.length + site.more.length, label: "Products shipped" },
  { value: site.industries.length, label: "Industries" },
]

const letters = (word) =>
  [...word].map((char, i) => (
    <span key={i} className="tagline-char" style={{ "--i": i }}>
      {char}
    </span>
  ))

// One word in its pill: the old word's letters roll out the top while the new one's roll in from below.
function Slot({ word, prev, delay = "0ms" }) {
  const slot = useRef(null)
  const current = useRef(null)

  // The pill glides to the incoming word's width; observing it also catches font loads and resizes.
  useEffect(() => {
    const node = current.current
    const observer = new ResizeObserver(() => slot.current.style.setProperty("--w", `${node.offsetWidth}px`))
    observer.observe(node)
    return () => observer.disconnect()
  }, [word])

  return (
    <span ref={slot} className="tagline-slot" style={{ "--d": delay }}>
      {prev && prev !== word && (
        <span key={`out-${prev}`} className="tagline-out">
          {letters(prev)}
        </span>
      )}
      <span key={`in-${word}`} ref={current} className={prev ? "tagline-in" : undefined}>
        {letters(word)}
      </span>
    </span>
  )
}

function Tagline() {
  const [index, setIndex] = useState(0)
  const [prev, setPrev] = useState(null)
  const [from, to] = site.tagline[index]
  const [prevFrom, prevTo] = prev === null ? [] : site.tagline[prev]
  const next = () => {
    setPrev(index)
    setIndex((index + 1) % site.tagline.length)
  }

  return (
    <button
      type="button"
      aria-label="Cycle tagline"
      onClick={next}
      className="tagline group mt-5 inline-flex max-w-full flex-wrap items-baseline gap-x-2 gap-y-2 text-left text-2xl font-bold tracking-[-0.04em] sm:text-3xl"
    >
      <span className="text-white/55">I ship</span>
      <Slot word={from} prev={prevFrom} />
      <span className="text-white/55">into</span>
      <Slot word={to} prev={prevTo} delay="110ms" />
      <span className="-ml-1.5 text-white/55">.</span>
      {/* The active dot's fill is the timer: when it finishes, the next pair rolls in. Hover pauses it. */}
      <span aria-hidden="true" className="ml-1 flex gap-1.5 self-center">
        {site.tagline.map((pair, i) => (
          <span
            key={pair.join()}
            className={`h-1.5 overflow-hidden rounded-full transition-[width,background-color] duration-500 ease-out ${i === index ? "w-6 bg-white/15" : "w-1.5 bg-white/25"}`}
          >
            {i === index && <span className="tagline-timer block h-full rounded-full bg-white/80" onAnimationEnd={next} />}
          </span>
        ))}
      </span>
    </button>
  )
}

export default function Hero() {
  return (
    <section id="top" data-pointer className="relative scroll-mt-24 overflow-hidden">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-light pointer-events-none absolute inset-0" />
      <div className="hero-wash pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[52rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.08),rgba(176,198,255,0.05)_42%,transparent_70%)] blur-3xl" />
      <div className="orb-drift pointer-events-none absolute top-16 -left-16 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(196,181,253,0.14),transparent_68%)] blur-3xl" />
      <div className="orb-drift-reverse pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.12),transparent_68%)] blur-3xl" />

      <div className="hero-inner relative mx-auto grid min-h-svh max-w-6xl content-center items-center gap-12 px-6 pt-28 pb-16 md:grid-cols-[minmax(0,1fr)_300px] md:gap-16">
        <div>
          <Reveal className="flex flex-wrap items-center gap-3 text-xs font-semibold text-white/70">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 backdrop-blur">
              <span className="pulse-dot" />
              {site.availability}
            </span>
            <span>{site.location}</span>
          </Reveal>
          <Reveal
            as="h1"
            delay={60}
            className="sheen mt-6 text-[clamp(3rem,9vw,7.25rem)] leading-[0.95] font-extrabold tracking-[-0.06em]"
          >
            <SplitText text={site.name} />
          </Reveal>
          <Reveal
            as="p"
            delay={260}
            className="mt-5 bg-gradient-to-b from-white to-white/40 bg-clip-text py-[0.06em] font-display text-lg leading-snug font-bold tracking-[-0.04em] text-transparent sm:text-2xl"
          >
            {site.title}
          </Reveal>
          <Reveal delay={320}>
            <Tagline />
          </Reveal>
          <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted">
            {site.about.map((paragraph, index) => (
              <Reveal as="p" key={paragraph} delay={380 + index * 70}>
                {paragraph}
              </Reveal>
            ))}
          </div>
          <ul className="mt-8 flex flex-wrap gap-3">
            {site.links.map((link, index) => (
              <Reveal as="li" key={link.label} delay={480 + index * 55}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  data-magnetic
                  className={`inline-flex rounded-full border px-5 py-2.5 text-sm font-semibold transition duration-300 ease-out ${
                    index === 0
                      ? "border-white bg-white text-black shadow-[0_10px_40px_rgba(186,210,255,0.25)] hover:shadow-[0_10px_50px_rgba(186,210,255,0.45)]"
                      : "border-white/20 text-white hover:border-white hover:bg-white hover:text-black"
                  }`}
                >
                  <Roll>{link.label}</Roll>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal lift="image" delay={200} className="w-full max-w-[300px] md:justify-self-end">
          <div data-pointer className="tilt portrait-frame">
            <img
              src="/portrait.jpg"
              width="800"
              height="1000"
              alt={site.name}
              fetchPriority="high"
              className="portrait-img block w-full rounded-[27px] object-cover"
            />
            <span aria-hidden="true" className="tilt-glare" />
          </div>
        </Reveal>

        <ul className="grid grid-cols-3 gap-6 border-t border-line pt-6 md:col-span-2">
          {stats.map((stat, index) => (
            <Reveal as="li" key={stat.label} delay={560 + index * 80}>
              <p className="font-display text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">
                <span className="sr-only">{stat.value}+</span>
                <span aria-hidden="true" className="count" style={{ "--to": stat.value }} />
                <span aria-hidden="true" className="text-white/40">
                  +
                </span>
              </p>
              <p className="mt-1 text-[11px] font-semibold tracking-[0.16em] text-white/45 uppercase">{stat.label}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
