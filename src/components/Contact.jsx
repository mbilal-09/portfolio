import { useEffect, useState } from "react"
import { site } from "../content"
import Arrow from "./Arrow"
import Reveal from "./Reveal"
import Roll from "./Roll"
import SectionHeading from "./SectionHeading"
import SplitText from "./SplitText"

const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" })
const socials = [
  ...site.links.filter((link) => !link.href.startsWith("mailto:")),
  { label: "Resume", href: site.resume },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [time, setTime] = useState(() => clock.format(new Date()))

  useEffect(() => {
    const id = window.setInterval(() => setTime(clock.format(new Date())), 15000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(id)
  }, [copied])

  // Clipboard can be missing or refused (insecure context, permissions); the address stays visible either way.
  const copy = () =>
    navigator.clipboard?.writeText(site.email).then(
      () => setCopied(true),
      () => {},
    )

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-line">
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(186,210,255,0.18),transparent_68%)] blur-3xl" />
      <div className="orb-drift pointer-events-none absolute top-24 -left-32 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(196,181,253,0.1),transparent_68%)] blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-6 pt-24 pb-8 sm:pt-32">
        <Reveal>
          <SectionHeading index="05" title="Contact" />
        </Reveal>
        <Reveal
          as="p"
          delay={90}
          className="sheen mt-10 font-display text-[clamp(2.5rem,9vw,7.5rem)] leading-[0.95] font-extrabold tracking-[-0.055em]"
        >
          <span className="block">
            <SplitText text="Open to full-time." />
          </span>
          <span className="block opacity-60">
            <SplitText text="Say hello." />
          </span>
        </Reveal>

        <div className="mt-14 flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <Reveal delay={160} className="flex items-center gap-6 sm:gap-8">
            <a
              href={`mailto:${site.email}`}
              data-magnetic
              className="email-orb group relative grid size-32 shrink-0 place-items-center overflow-hidden rounded-full bg-white text-sm font-semibold text-black shadow-[0_20px_60px_rgba(186,210,255,0.25)] transition duration-300 ease-out sm:size-40"
            >
              <span className="relative flex flex-col items-center gap-2">
                <Arrow className="size-5 -rotate-45 transition-transform duration-500 ease-out group-hover:rotate-0" />
                Email me
              </span>
            </a>
            <button type="button" onClick={copy} className="group min-w-0 text-left">
              <span className="block text-[11px] font-semibold tracking-[0.16em] text-white/45 uppercase">
                {copied ? "Copied ✓" : "Click to copy"}
              </span>
              <span className="link-underline mt-1 inline-block max-w-full font-display text-lg font-bold tracking-[-0.03em] break-all sm:text-2xl">
                {site.email}
              </span>
            </button>
            <span role="status" className="sr-only">
              {copied ? "Email address copied" : ""}
            </span>
          </Reveal>

          <Reveal as="ul" delay={220} className="flex flex-wrap gap-x-6 gap-y-3">
            {socials.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-white/70 transition duration-300 hover:text-white"
                >
                  <Roll>{link.label}</Roll>
                  <Arrow className="size-3 -rotate-45 transition-transform duration-300 ease-out group-hover:rotate-0" />
                </a>
              </li>
            ))}
          </Reveal>
        </div>

        <footer className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-xs text-white/45 sm:mt-32">
          {/* Year and clock come from the build when prerendered and from now when hydrated. */}
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p suppressHydrationWarning className="inline-flex items-center gap-2">
            <span className="pulse-dot" />
            {site.location.split(",")[0]} · {time} PKT
          </p>
          <a
            href="#top"
            data-magnetic
            className="group inline-flex items-center gap-1.5 font-semibold text-white/70 transition duration-300 hover:text-white"
          >
            <Roll>Back to top</Roll>
            <Arrow className="size-3 -rotate-90" />
          </a>
        </footer>
      </div>
    </section>
  )
}
