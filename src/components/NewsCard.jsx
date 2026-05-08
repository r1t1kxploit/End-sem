import { ExternalLink, Calendar, User, Globe } from 'lucide-react';
import { formatRelativeTime } from '../utils/formatters';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&q=80';

export default function NewsCard({ article }) {
  const {
    title, description, url, urlToImage,
    source, author, publishedAt,
  } = article;

  return (
    <article className="card card-hover flex flex-col overflow-hidden animate-fade-in group">
      {/* Thumbnail */}
      <div className="relative h-44 overflow-hidden bg-slate-100 dark:bg-cosmic-700 flex-shrink-0">
        <img
          src={urlToImage || FALLBACK_IMG}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.currentTarget.src = FALLBACK_IMG; }}
          loading="lazy"
        />
        {/* Source badge */}
        {source?.name && (
          <span className="absolute top-2 left-2 badge bg-space-600/90 text-white backdrop-blur-sm">
            {source.name}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <h3 className="font-semibold text-slate-900 dark:text-white text-sm leading-snug line-clamp-2 group-hover:text-space-500 transition-colors">
          {title || 'Untitled'}
        </h3>

        {description && (
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed flex-1">
            {description}
          </p>
        )}

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-auto pt-2 border-t border-slate-100 dark:border-cosmic-600">
          {author && (
            <span className="flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500 truncate max-w-[120px]">
              <User size={11} /> {author.split(',')[0]}
            </span>
          )}
          {publishedAt && (
            <span className="flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
              <Calendar size={11} /> {formatRelativeTime(publishedAt)}
            </span>
          )}
        </div>

        {/* Read More */}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-1 justify-center text-xs py-1.5"
        >
          Read More <ExternalLink size={12} />
        </a>
      </div>
    </article>
  );
}
