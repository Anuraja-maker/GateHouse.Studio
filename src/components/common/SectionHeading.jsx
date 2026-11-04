export default function SectionHeading({ numeral, eyebrow, title, intro, id, align = "left", children }) {
  return (
    <div className={`mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${align === "center" ? "text-center" : ""}`}>
      <div className="max-w-2xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em]">
          {numeral && <span className="font-bold">{numeral} · </span>}
          {eyebrow}
        </p>
        <h2 id={id} className="font-display text-3xl font-bold leading-tight md:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-3 text-base md:text-lg">{intro}</p>}
      </div>
      {children}
    </div>
  );
}
