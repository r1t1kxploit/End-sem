import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function ErrorState({ message, onRetry, small = false }) {
  if (small) {
    return (
      <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 text-sm p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-200 dark:border-amber-800/40">
        <AlertTriangle size={15} className="flex-shrink-0" />
        <span className="flex-1">{message}</span>
        {onRetry && (
          <button onClick={onRetry} className="btn-ghost text-xs px-2 py-1">
            Retry
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
      <div className="w-14 h-14 rounded-2xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
        <AlertTriangle size={28} className="text-red-500 dark:text-red-400" />
      </div>
      <div>
        <p className="font-semibold text-slate-800 dark:text-slate-200">Something went wrong</p>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xs">{message}</p>
      </div>
      {onRetry && (
        <button onClick={onRetry} className="btn-primary gap-2">
          <RefreshCw size={14} />
          Try Again
        </button>
      )}
    </div>
  );
}
