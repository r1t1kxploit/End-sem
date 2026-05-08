export function Loader({ className = 'h-40' }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="relative">
        <div className="w-10 h-10 rounded-full border-4 border-space-200 dark:border-cosmic-700" />
        <div className="absolute inset-0 w-10 h-10 rounded-full border-4 border-transparent border-t-space-600 animate-spin" />
      </div>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="card p-4 space-y-3">
      <div className="skeleton h-40 rounded-xl" />
      <div className="skeleton h-4 w-3/4" />
      <div className="skeleton h-3 w-1/2" />
      <div className="skeleton h-3 w-full" />
      <div className="skeleton h-3 w-5/6" />
    </div>
  );
}

export function SkeletonStat() {
  return (
    <div className="stat-card space-y-2">
      <div className="skeleton h-3 w-1/2" />
      <div className="skeleton h-7 w-2/3" />
      <div className="skeleton h-3 w-3/4" />
    </div>
  );
}
