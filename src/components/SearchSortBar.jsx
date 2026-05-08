import { Search, SortAsc, X, RefreshCw } from 'lucide-react';

export default function SearchSortBar({
  search, setSearch,
  sortBy, setSortBy,
  onRefresh, loading,
  sourceFilter, clearSourceFilter,
}) {
  return (
    <div className="flex flex-wrap gap-3 items-center">
      {/* Search */}
      <div className="relative flex-1 min-w-[180px]">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <input
          type="text"
          className="input pl-9 pr-9"
          placeholder="Search articles…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Sort */}
      <div className="relative">
        <SortAsc size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <select
          className="select pl-8 w-36"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="date">Sort: Date</option>
          <option value="source">Sort: Source</option>
        </select>
      </div>

      {/* Source filter chip */}
      {sourceFilter && (
        <button
          onClick={clearSourceFilter}
          className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl bg-space-100 dark:bg-space-900/40 text-space-700 dark:text-space-300 border border-space-200 dark:border-space-700/40 hover:bg-space-200 dark:hover:bg-space-800/40 transition"
        >
          {sourceFilter} <X size={12} />
        </button>
      )}

      {/* Refresh */}
      <button
        onClick={onRefresh}
        disabled={loading}
        className="btn-ghost disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
        <span className="hidden sm:inline text-sm">Refresh</span>
      </button>
    </div>
  );
}
