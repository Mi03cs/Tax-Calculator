export default function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  error,
  hint,
  required = true,
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium text-slate-300">
        {label}
        {required && <span className="ml-1 text-cyan-400">*</span>}
      </label>
      <select
        id={id}
        value={value}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange(event.target.value)}
        className={`w-full rounded-xl border bg-slate-950/60 px-3 py-2.5 text-sm text-white outline-none transition focus:ring-2 focus:ring-cyan-400/20 ${
          error ? "border-rose-500" : "border-slate-700/80 focus:border-cyan-400/70"
        }`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? (
        <p className="text-xs font-medium text-rose-300">{error}</p>
      ) : hint ? (
        <p className="text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
}
