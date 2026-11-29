// Splits text into masked words of characters for the rise-in reveal; screen readers get the plain text.
export default function SplitText({ text }) {
  const words = text.split(" ")
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => {
          const start = words.slice(0, w).join("").length
          return (
            <span key={w}>
              {w ? " " : null}
              <span className="split-word">
                {[...word].map((char, c) => (
                  <span key={c} className="split-char" style={{ "--i": start + c }}>
                    {char}
                  </span>
                ))}
              </span>
            </span>
          )
        })}
      </span>
    </>
  )
}
