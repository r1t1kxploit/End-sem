import { AlertTriangle } from 'lucide-react';
import NewsCard from './NewsCard';
import { SkeletonCard } from './Loader';
import SearchSortBar from './SearchSortBar';
import ErrorState from './ErrorState';

export default function NewsList({
  filtered, articles, loading, error, isStale,
  search, setSearch, sortBy, setSortBy,
  onRefresh, sourceFilter, clearSourceFilter,
}) {
  return (
    <section>
      {/* Section header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Latest News
          {articles.length > 0 && (
            <span className="ml-2 badge bg-slate-100 dark:bg-cosmic-700 text-slate-600 dark:text-slate-300 font-normal">
              {filtered.length}/{articles.length}
            </span>
          )}
        </h2>
        {isStale && (
          <span className="flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400">
            <AlertTriangle size={12} /> Cached data
          </span>
        )}
      </div>

      {/* Controls */}
      <div className="mb-5">
        <SearchSortBar
          search={search}
          setSearch={setSearch}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onRefresh={onRefresh}
          loading={loading}
          sourceFilter={sourceFilter}
          clearSourceFilter={clearSourceFilter}
        />
      </div>

      {/* Error */}
      {error && !loading && articles.length === 0 && (
        <ErrorState message={error} onRetry={onRefresh} />
      )}

      {/* Skeleton loaders */}
      {loading && articles.length === 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && filtered.length === 0 && articles.length > 0 && (
        <div className="text-center py-12 text-slate-400 dark:text-slate-500">
          <p className="text-lg">🔍 No articles match your search</p>
          <button onClick={() => setSearch('')} className="btn-ghost mt-3 text-sm">
            Clear search
          </button>
        </div>
      )}

      {/* Article grid */}
      {filtered.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((article, i) => (
            <NewsCard key={`${article.url}-${i}`} article={article} />
          ))}
        </div>
      )}
    </section>
  );
}
