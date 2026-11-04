// Form fields in the structure-guide style: bold uppercase labels, 2px borders,
// focus inverts to black. Use as="select" or as="textarea" for other inputs.

export default function Field({ label, id, as = "input", required, options = [], hint, ...props }) {
  const control =
    "w-full border-2 border-black bg-white px-3 py-2 text-black placeholder:italic focus:bg-black focus:text-white focus:outline-none";

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-mono text-xs font-bold uppercase tracking-widest">
        {label} {required && <span aria-hidden="true">*</span>}
      </label>
      {as === "select" ? (
        <select id={id} name={id} required={required} className={`${control} appearance-none`} {...props}>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : as === "textarea" ? (
        <textarea id={id} name={id} required={required} rows={4} className={control} {...props} />
      ) : (
        <input id={id} name={id} required={required} className={control} {...props} />
      )}
      {hint && <p className="text-xs italic">{hint}</p>}
    </div>
  );
}
