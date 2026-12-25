// Decorative QR-style artwork. It has no finder squares and encodes nothing, so it cannot be scanned.
export default function DemoQR({ seed, label }: { seed: string; label: string }) {
  let h = [...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
  const cells = []
  for (let y = 0; y < 17; y++)
    for (let x = 0; x < 17; x++) {
      h = (h * 1664525 + 1013904223) >>> 0
      const centre = x > 3 && x < 13 && y > 5 && y < 11
      if (!centre && h >>> 31) cells.push(<circle key={`${x}-${y}`} cx={x + 0.5} cy={y + 0.5} r={0.4} />)
    }
  return (
    <figure className="w-40 shrink-0">
      <svg viewBox="-1 -1 19 19" role="img" aria-label={label} className="w-full border border-line bg-white fill-ink">
        {cells}
        <text x="8.5" y="9.4" textAnchor="middle" fontSize="2.6" fontWeight="800" className="fill-accent-deep">DEMO</text>
      </svg>
      <figcaption className="mt-2 text-xs leading-snug text-muted">Demo QR Code — Not an Active Invitation.</figcaption>
    </figure>
  )
}
