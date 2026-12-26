// Form fields on black: Space Mono labels, underline inputs, orange focus line.
export default function Field({ label, id, as = "input", required, options = [], hint, ...props }) {
  const control =
    "w-full border-0 border-b border-line bg-transparent px-0 py-3 text-base text-bone transition-colors focus:border-orange focus:outline-none [&>option]:bg-coal";

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="label">
        {label} {required && <span aria-hidden="true" className="text-orange">*</span>}
      </label>
      {as === "select" ? (
        <select id={id} name={id} required={required} className={`${control} cursor-pointer appearance-none`} {...props}>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : as === "textarea" ? (
        <textarea id={id} name={id} required={required} rows={3} className={`${control} resize-none`} {...props} />
      ) : (
        <input id={id} name={id} required={required} className={control} {...props} />
      )}
      {hint && <p className="text-xs text-ash">{hint}</p>}
    </div>
  );
}
