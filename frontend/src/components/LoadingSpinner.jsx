export default function LoadingSpinner({ label = "Calculating..." }) {
  return (
    <div className="flex items-center gap-2 text-sm font-medium text-cyan-200">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-300/30 border-t-cyan-300" />
      {label}
    </div>
  );
}
