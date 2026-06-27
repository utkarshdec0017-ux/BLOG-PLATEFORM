export default function Spinner({ label = 'Loading' }) {
  return (
    <div className="flex min-h-[240px] items-center justify-center">
      <div className="flex items-center gap-3 text-sm font-semibold">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-leaf border-t-transparent" />
        {label}
      </div>
    </div>
  );
}
