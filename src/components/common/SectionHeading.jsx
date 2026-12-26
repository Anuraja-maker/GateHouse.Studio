// Section title block: mono eyebrow with number, big Outfit heading, short intro.
// `light` → for bone sections.
export default function SectionHeading({ numeral, eyebrow, title, intro, id, light = false, children }) {
  return (
    <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <p className="reveal eyebrow mb-5">
          {numeral && <span className={light ? "text-stone" : "text-ash"}>{numeral} — </span>}
          {eyebrow}
        </p>
        <h2 id={id} className={`reveal h-section ${light ? "text-black" : "text-bone"}`} style={{ "--i": 1 }}>
          {title}
        </h2>
        {intro && (
          <p className={`reveal mt-5 max-w-xl text-lg leading-relaxed ${light ? "text-stone" : "text-ash"}`} style={{ "--i": 2 }}>
            {intro}
          </p>
        )}
      </div>
      {children && (
        <div className="reveal" style={{ "--i": 2 }}>
          {children}
        </div>
      )}
    </div>
  );
}
