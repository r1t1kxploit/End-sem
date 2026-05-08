import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ReferenceLine,
} from 'recharts';
import { formatTimestamp } from '../utils/formatters';
import { Zap } from 'lucide-react';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card px-3 py-2 text-xs shadow-xl">
      <p className="font-semibold text-space-500">{payload[0].value?.toLocaleString()} km/h</p>
      <p className="text-slate-400">{formatTimestamp(payload[0].payload.time)}</p>
    </div>
  );
};

export default function SpeedChart({ speedHistory }) {
  const data = speedHistory.map((s) => ({
    speed: s.speed,
    time: s.time,
    label: formatTimestamp(s.time),
  }));

  const avgSpeed = data.length
    ? Math.round(data.reduce((a, b) => a + b.speed, 0) / data.length)
    : null;

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Zap size={18} className="text-amber-500" />
          <h2 className="font-semibold text-slate-800 dark:text-white">ISS Speed History</h2>
        </div>
        {avgSpeed !== null && (
          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
            avg {avgSpeed.toLocaleString()} km/h
          </span>
        )}
      </div>

      {data.length < 2 ? (
        <div className="h-40 flex items-center justify-center text-sm text-slate-400">
          Collecting speed data… ({data.length}/2 readings)
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data} margin={{ top: 4, right: 8, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 10, fill: '#94a3b8' }}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fontSize: 10, fill: '#94a3b8' }}
              domain={['auto', 'auto']}
              tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            {avgSpeed && (
              <ReferenceLine
                y={avgSpeed}
                stroke="#f59e0b"
                strokeDasharray="4 2"
                strokeWidth={1.5}
              />
            )}
            <Line
              type="monotone"
              dataKey="speed"
              stroke="#6366f1"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: '#6366f1', stroke: 'white', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
