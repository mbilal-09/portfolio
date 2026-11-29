import SplitText from "./SplitText"

// Sized off its own width (container query), so it fits both full-width and half-column sections.
export default function SectionHeading({ index, title }) {
  return (
    <div className="@container">
      <p
        aria-hidden="true"
        className="flex items-center gap-4 font-display text-xs font-semibold tracking-[0.2em] text-white/45 uppercase"
      >
        {index ? <span>({index})</span> : null}
        <span className="heading-rule h-px flex-1 bg-linear-to-r from-white/30 to-transparent" />
      </p>
      <h2 className="sheen mt-5 text-[clamp(2.25rem,13cqi,5.5rem)] leading-[0.95] font-extrabold tracking-[-0.055em]">
        <SplitText text={title} />
      </h2>
    </div>
  )
}
