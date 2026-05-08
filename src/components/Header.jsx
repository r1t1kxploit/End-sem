import { Moon, Sun, Satellite, RefreshCw } from 'lucide-react';

export default function Header({ theme, toggleTheme, onRefreshAll, lastUpdated }) {
  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-200/50 dark:border-white/10">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-space-600 text-white shadow-lg shadow-space-500/30 flex-shrink-0">
            <Satellite size={18} />
          </div>
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-bold gradient-text truncate leading-tight">
              ISS & News Dashboard
            </h1>
            {lastUpdated && (
              <p className="text-xs text-slate-400 dark:text-slate-500 hidden sm:block">
                Updated {lastUpdated.toLocaleTimeString()}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onRefreshAll}
            className="btn-ghost text-xs sm:text-sm gap-1.5"
            title="Refresh all data"
          >
            <RefreshCw size={14} />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <button
            onClick={toggleTheme}
            className="btn-icon btn-ghost"
            title="Toggle theme"
            aria-label="Toggle dark/light mode"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
