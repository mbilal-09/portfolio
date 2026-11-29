import { site } from "../content"
import Arrow from "./Arrow"
import Reveal from "./Reveal"
import Roll from "./Roll"
import SectionHeading from "./SectionHeading"

function Links({ links }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="group/link inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white/80 transition duration-300 ease-out hover:border-white hover:bg-white hover:text-black"
          >
            <Roll>{link.label}</Roll>
            <Arrow className="size-3 -rotate-45 transition-transform duration-300 ease-out group-hover/link:rotate-0" />
          </a>
        </li>
      ))}
    </ul>
  )
}

function Featured({ item, delay }) {
  return (
    <Reveal
      as="article"
      lift="image"
      delay={delay}
      data-pointer
      className="spotlight group relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-b from-white/[0.04] to-white/[0.01] p-7 transition-colors duration-500 hover:bg-white/[0.04] sm:p-10"
    >
      <span
        aria-hidden="true"
        className="work-index pointer-events-none absolute -top-3 right-4 font-display text-[6rem] leading-none font-extrabold tracking-[-0.06em] select-none md:top-auto md:right-auto md:-bottom-6 md:left-8 md:text-[8.5rem]"
      >
        {item.index}
      </span>
      <div className="relative grid gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-white/45 uppercase">{item.meta}</p>
          <h3 className="mt-3 text-3xl font-bold tracking-[-0.04em] transition duration-500 ease-out group-hover:translate-x-1 sm:text-5xl">
            {item.title}
          </h3>
          <ul className="mt-6 flex flex-wrap gap-2">
            {item.role.split(", ").map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col md:col-span-7 md:pt-8">
          <p className="max-w-xl text-sm leading-relaxed text-cream/75 transition duration-300 group-hover:text-cream/90 sm:text-base">
            {item.summary}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream sm:text-base">{item.did}</p>
          <div className="mt-8">
            <Links links={item.links} />
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function Work() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:py-32">
      <div className="pointer-events-none absolute -right-24 bottom-40 h-72 w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(186,210,255,0.14),transparent_68%)] blur-3xl" />
      <Reveal>
        <SectionHeading index="04" title="Projects" />
      </Reveal>

      <div className="relative mt-14 space-y-5">
        {site.work.map((item, index) => (
          <Featured key={item.title} item={item} delay={index ? 80 : 0} />
        ))}
      </div>

      <Reveal as="h3" className="relative mt-20 text-xs font-semibold tracking-[0.2em] text-white/45 uppercase">
        More projects
      </Reveal>
      <ul className="relative mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {site.more.map((item, index) => (
          <Reveal
            as="li"
            key={item.title}
            delay={(index % 3) * 90}
            data-pointer
            className="spotlight group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-[background-color,translate] duration-500 ease-out hover:-translate-y-1 hover:bg-white/[0.04]"
          >
            <p className="text-[11px] font-semibold tracking-[0.16em] text-white/45 uppercase">{item.meta}</p>
            <h4 className="mt-3 text-xl font-bold tracking-[-0.03em]">{item.title}</h4>
            <p className="mt-3 text-sm leading-relaxed text-muted transition duration-300 group-hover:text-cream/90">
              {item.summary}
            </p>
            <div className="mt-auto pt-6">
              <Links links={item.links} />
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
