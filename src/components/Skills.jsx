import { site } from "../content"
import Industries from "./Industries"
import Reveal from "./Reveal"
import SectionHeading from "./SectionHeading"

// Keyed by group name in content.js; a group without an icon just shows none.
const icons = {
  Frontend: (
    <>
      <rect x="3" y="4" width="18" height="15" rx="2.5" />
      <path d="M3 8.5h18M7 6.25h.01M9.5 6.25h.01M8 12.5l-2 1.75 2 1.75M16 12.5l2 1.75-2 1.75M13 11.5l-2 5.5" />
    </>
  ),
  "Backend & data": (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.75" />
      <path d="M4.5 5.5v13c0 1.5 3.4 2.75 7.5 2.75s7.5-1.25 7.5-2.75v-13M4.5 12c0 1.5 3.4 2.75 7.5 2.75s7.5-1.25 7.5-2.75" />
    </>
  ),
  Mobile: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  "AI & payments": <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" />,
  Delivery: <path d="M6 3.5v11M6 14.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM18 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM18 9.5c0 4-6 3-10.5 6.5" />,
}

// Bento on a 6-column grid: the two largest groups share the first row, the rest take a third each.
const spans = ["sm:col-span-2 lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"]

export default function Skills() {
  const tools = site.skills.reduce((sum, group) => sum + group.items.length, 0)

  return (
    <section
      id="skills"
      className="relative z-10 scroll-mt-24 overflow-hidden border-y border-line bg-surface bg-[linear-gradient(180deg,rgba(255,255,255,0.045),rgba(16,16,18,0.92)_16%,#101012_50%,rgba(16,16,18,0.92)_84%,rgba(176,198,255,0.06))]"
    >
      <div className="orb-drift pointer-events-none absolute top-24 -right-32 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(147,197,253,0.1),transparent_68%)] blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-8">
            <SectionHeading index="02" title="Stack" />
          </Reveal>
          <Reveal as="p" delay={120} className="text-sm leading-relaxed text-muted md:col-span-4 md:pb-3 md:text-right">
            {tools} tools across {site.skills.length} areas, picked for shipping fast and keeping code easy to change.
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {site.skills.map((group, index) => (
            <Reveal
              as="li"
              key={group.group}
              delay={(index % 3) * 90}
              data-pointer
              className={`spotlight group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-linear-to-b from-white/[0.06] to-white/[0.015] p-6 hover:-translate-y-1 hover:border-white/15 sm:p-7 ${spans[index] ?? "lg:col-span-2"}`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-2xl border border-white/15 bg-white/[0.06] text-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition duration-500 ease-out group-hover:-rotate-6 group-hover:scale-110 group-hover:border-white/40 group-hover:text-white group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_32px_rgba(186,210,255,0.35)]">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="size-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {icons[group.group]}
                  </svg>
                </span>
                <span className="font-display text-sm font-semibold text-white/35 tabular-nums transition duration-300 group-hover:text-white">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-bold tracking-[-0.03em] sm:text-2xl">{group.group}</h3>
              <p className="mt-1 text-sm text-muted transition duration-300 group-hover:text-cream/85">{group.note}</p>
              <ul className="mt-6 flex flex-wrap gap-2 pt-1">
                {group.items.map((item) => (
                  <li key={item} className="chip px-3 py-1.5 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>

        <div className="mt-24 sm:mt-32">
          <Industries />
        </div>
      </div>
    </section>
  )
}
