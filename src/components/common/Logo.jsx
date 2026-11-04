// Gatehouse mark: a Roman arch (the gate) cut from a solid block, with a
// thin "horizon" line above it — ancient form, futuristic restraint.
export function LogoMark({ size = 32, inverted = false, className = "" }) {
  const block = inverted ? "#fff" : "#000";
  const cut = inverted ? "#000" : "#fff";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <rect width="40" height="40" fill={block} />
      <path d="M12 36V20a8 8 0 0 1 16 0v16z" fill={cut} />
      <rect x="8" y="7" width="24" height="2" fill={cut} />
    </svg>
  );
}

export default function Logo({ inverted = false, showDomain = true }) {
  return (
    <span className="inline-flex items-center gap-3">
      <LogoMark inverted={inverted} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-[0.18em]">GATEHOUSE</span>
        {showDomain && (
          <span className="font-mono text-[10px] uppercase tracking-[0.3em]">.studio</span>
        )}
      </span>
    </span>
  );
}
