export default function SummaryCard({ icon, label, value, sub, accent = false }) {
  return (
    <div className={`stat-card animate-fade-in ${accent ? 'border-space-500/40 dark:border-space-400/30' : ''}`}>
      <div className="flex items-start justify-between">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          {label}
        </span>
        <span className="text-slate-400 dark:text-slate-500">{icon}</span>
      </div>
      <p className={`text-xl sm:text-2xl font-bold font-mono mt-1 ${accent ? 'gradient-text' : 'text-slate-900 dark:text-white'}`}>
        {value ?? '—'}
      </p>
      {sub && (
        <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">{sub}</p>
      )}
    </div>
  );
}
