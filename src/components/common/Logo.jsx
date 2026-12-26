// Gatehouse mark: an arched door (the gate) cut from a solid square, with a lintel bar above it.
//   on black (default) → Bone square, Black arch
//   on light (`light`) → Black square, Bone arch
export function LogoMark({ size = 32, light = false, className = "" }) {
  const block = light ? "#0B0B0B" : "#F5F3EF";
  const cut = light ? "#F5F3EF" : "#0B0B0B";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <rect width="40" height="40" fill={block} />
      <path d="M12 36V20a8 8 0 0 1 16 0v16z" fill={cut} />
      <rect x="8" y="7" width="24" height="2" fill={cut} />
    </svg>
  );
}

export default function Logo({ light = false, showDomain = true }) {
  return (
    <span className={`inline-flex items-center gap-3 ${light ? "text-black" : "text-bone"}`}>
      <LogoMark light={light} />
      <span className="flex flex-col leading-none">
        <span className="font-logo text-[17px] font-bold tracking-[0.18em]">GATEHOUSE</span>
        {showDomain && (
          <span className={`mt-1 font-mono text-[9px] uppercase tracking-[0.3em] ${light ? "text-stone" : "text-ash"}`}>.studio</span>
        )}
      </span>
    </span>
  );
}
