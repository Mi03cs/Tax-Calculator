export default function Field({
  id,
  label,
  value,
  onChange,
  placeholder = "",
  error,
  hint,
  prefix,
  suffix,
  inputMode = "decimal",
  required = true,
  disabled = false,
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="flex items-center justify-between text-sm font-medium text-slate-300">
        <span>
          {label}
          {required && <span className="ml-1 text-cyan-400">*</span>}
        </span>
      </label>

      <div
        className={`flex items-center rounded-xl border bg-slate-950/60 transition focus-within:ring-2 focus-within:ring-cyan-400/20 ${
          error
            ? "border-rose-500 focus-within:border-rose-400"
            : "border-slate-700/80 focus-within:border-cyan-400/70"
        }`}
      >
        {prefix && (
          <span className="select-none border-r border-slate-700/80 px-3 py-2.5 text-xs font-semibold tracking-wide text-slate-500">
            {prefix}
          </span>
        )}
        <input
          id={id}
          type="text"
          inputMode={inputMode}
          autoComplete="off"
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          onChange={(event) => onChange(event.target.value)}
          className="w-full min-w-0 bg-transparent px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-600 disabled:cursor-not-allowed disabled:text-slate-500"
        />
        {suffix && <span className="select-none px-3 text-xs font-semibold text-slate-500">{suffix}</span>}
      </div>

      {error ? (
        <p id={`${id}-error`} className="text-xs font-medium text-rose-300">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-slate-500">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
