export default function ErrorAlert({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="mb-5 flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-100"
    >
      <span aria-hidden="true" className="mt-0.5 text-base">⚠</span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold">Input error</p>
        <p className="mt-0.5 break-words text-rose-200/90">{message}</p>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="rounded-lg px-2 py-1 text-xs font-semibold text-rose-200 hover:bg-rose-500/20"
        >
          Dismiss
        </button>
      )}
    </div>
  );
}
