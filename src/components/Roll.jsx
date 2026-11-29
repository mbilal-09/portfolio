// On hover of the parent link or button, the label rolls up and a copy rolls in (see .roll in index.css).
export default function Roll({ children }) {
  return (
    <span className="roll">
      <span data-text={children}>{children}</span>
    </span>
  )
}
