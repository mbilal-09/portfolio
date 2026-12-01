import { site } from "../content"
import Arrow from "./Arrow"
import Reveal from "./Reveal"
import Roll from "./Roll"
import SectionHeading from "./SectionHeading"

const months = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  June: 5,
  Jul: 6,
  July: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
}

function durationFor(period) {
  const match = period.match(/^([A-Za-z]+)\s+(\d{4})\s+—\s+(?:([A-Za-z]+)\s+(\d{4})|Present)$/)
  if (!match || months[match[1]] === undefined) return ""
  const start = new Date(Number(match[2]), months[match[1]], 1)
  const end =
    match[3] && months[match[3]] !== undefined
      ? new Date(Number(match[4]), months[match[3]], 1)
      : new Date()
  const total =
    (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()) + 1
  const monthsCount = Math.max(total, 1)
  const years = Math.floor(monthsCount / 12)
  const rest = monthsCount % 12
  return [
    years ? `${years} ${years === 1 ? "year" : "years"}` : "",
    rest ? `${rest} ${rest === 1 ? "month" : "months"}` : "",
  ]
    .filter(Boolean)
    .join(" ")
}

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24">
      <div className="pointer-events-none absolute -bottom-8 -left-48 h-72 w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(186,210,255,0.16),transparent_68%)] blur-3xl" />
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <Reveal>
          <SectionHeading index="01" title="Experience" />
        </Reveal>
        <div className="relative mt-14">
          {/* The fill draws down the line as the timeline passes the middle of the screen. */}
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-px overflow-hidden bg-line">
            <span className="timeline-fill absolute inset-0 origin-top bg-linear-to-b from-white via-white/70 to-white/10" />
          </span>
          <ol className="space-y-3">
            {site.experience.map((item, index) => (
              <li key={item.period + item.role} className="relative pl-8 sm:pl-10">
                <span
                  aria-hidden="true"
                  className="timeline-dot absolute top-[25px] left-0 size-[11px] rounded-full border sm:top-[33px]"
                />
                <Reveal
                  delay={Math.min(index * 90, 280)}
                  data-pointer
                  className="spotlight group grid gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.015] p-5 transition-colors duration-500 hover:bg-white/[0.035] sm:grid-cols-12 sm:gap-6 sm:p-7"
                >
                  <div className="sm:col-span-3">
                    <p className="text-sm text-white/70 transition duration-300 group-hover:text-white">{item.period}</p>
                    {/* Ongoing durations count to today, so the prerendered build can be a month behind. */}
                    <p
                      suppressHydrationWarning
                      className="mt-1 flex items-center gap-2 text-sm text-white/45 transition duration-300 group-hover:text-white/70"
                    >
                      {durationFor(item.period)}
                      {item.period.endsWith("Present") ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                          <span className="pulse-dot" />
                          Now
                        </span>
                      ) : null}
                    </p>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="text-xl font-semibold transition duration-500 ease-out group-hover:translate-x-1 group-hover:text-white sm:text-2xl">
                      {item.role}
                    </h3>
                    {item.place ? (
                      <p className="mt-1 text-muted transition duration-300 group-hover:text-cream">{item.place}</p>
                    ) : null}
                    {item.detail.length ? (
                      <div className="mt-3 max-w-xl space-y-2 text-sm leading-relaxed text-muted transition duration-300 group-hover:text-cream/90">
                        {item.detail.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                    ) : null}
                    <ul className="tech-pills mt-4 flex max-w-xl flex-wrap gap-2">
                      {item.stack.map((tech) => (
                        <li key={tech} className="chip">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-8 flex justify-end">
          <a
            href={site.resume}
            target="_blank"
            rel="noreferrer"
            data-magnetic
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition duration-300 ease-out hover:border-white hover:bg-white hover:text-black"
          >
            <Roll>View resume</Roll>
            <Arrow className="h-3.5 w-3.5 -rotate-45 transition-transform duration-300 ease-out group-hover:rotate-0" />
          </a>
        </div>
      </div>
    </section>
  )
}
