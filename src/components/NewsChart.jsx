import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend,
} from 'recharts';
import { Newspaper } from 'lucide-react';

const COLORS = [
  '#6366f1', '#818cf8', '#a5b4fc',
  '#34d399', '#f59e0b', '#f87171',
  '#38bdf8', '#fb923c', '#c084fc', '#4ade80',
];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card px-3 py-2 text-xs shadow-xl">
      <p className="font-semibold">{payload[0].name}</p>
      <p className="text-slate-500">{payload[0].value} article{payload[0].value !== 1 ? 's' : ''}</p>
    </div>
  );
};

export default function NewsChart({ articles, onFilterBySource }) {
  // Group articles by source
  const sourceCounts = articles.reduce((acc, a) => {
    const src = a.source?.name || 'Unknown';
    acc[src] = (acc[src] || 0) + 1;
    return acc;
  }, {});

  const data = Object.entries(sourceCounts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  if (!data.length) {
    return (
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-3">
          <Newspaper size={18} className="text-space-500" />
          <h2 className="font-semibold text-slate-800 dark:text-white">News by Source</h2>
        </div>
        <div className="h-40 flex items-center justify-center text-sm text-slate-400">
          No articles loaded
        </div>
      </div>
    );
  }

  return (
    <div className="card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Newspaper size={18} className="text-space-500" />
        <h2 className="font-semibold text-slate-800 dark:text-white">News by Source</h2>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            dataKey="value"
            onClick={(entry) => onFilterBySource && onFilterBySource(entry.name)}
            style={{ cursor: onFilterBySource ? 'pointer' : 'default' }}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => (
              <span className="text-xs text-slate-600 dark:text-slate-300">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>

      {onFilterBySource && (
        <p className="text-xs text-slate-400 text-center mt-1">Click a slice to filter articles</p>
      )}
    </div>
  );
}
