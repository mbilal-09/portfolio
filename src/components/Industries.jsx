import { site } from "../content"
import Reveal from "./Reveal"
import SectionHeading from "./SectionHeading"

const industries = [...site.industries].sort((a, b) => b.count - a.count)
const most = industries[0].count

export default function Industries() {
  return (
    <div id="industries" className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <Reveal>
          <SectionHeading index="03" title="Industries" />
        </Reveal>
        <Reveal as="p" delay={120} className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
          Products shipped for {industries.length} industries, from Saudi fintech to healthcare and construction.
        </Reveal>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-8">
        {industries.map((industry, index) => (
          <Reveal
            as="li"
            key={industry.name}
            delay={(index % 3) * 70 + Math.floor(index / 3) * 60}
            data-pointer
            className="spotlight group flex flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-5 hover:-translate-y-1 hover:bg-white/[0.05] sm:p-6"
          >
            <p className="font-display text-4xl leading-none font-extrabold tracking-[-0.05em] text-white/90 transition duration-300 group-hover:text-white sm:text-5xl">
              <span className="sr-only">{industry.count}</span>
              <span aria-hidden="true" className="count count-pad" style={{ "--to": industry.count }} />
            </p>
            <p className="mt-3 text-sm font-semibold text-cream/80 transition duration-300 group-hover:translate-x-0.5 group-hover:text-white">
              {industry.name}
            </p>
            <div aria-hidden="true" className="mt-auto flex gap-1 pt-5">
              {Array.from({ length: most }, (_, i) => (
                <span
                  key={i}
                  className={`industry-seg h-1 flex-1 rounded-full ${i < industry.count ? "is-on bg-white/60" : "bg-white/10"}`}
                  style={{ "--s": i }}
                />
              ))}
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}
