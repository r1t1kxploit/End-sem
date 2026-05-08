import { Users, Rocket } from 'lucide-react';
import { Loader } from './Loader';

export default function PeopleInSpace({ people, loading }) {
  const crafts = ['ISS', 'Tiangong', 'other'];

  if (loading && !people) {
    return (
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Users size={18} className="text-space-500" />
          <h2 className="font-semibold text-slate-800 dark:text-white">People in Space</h2>
        </div>
        <Loader className="h-20" />
      </div>
    );
  }

  if (!people) {
    return (
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-2">
          <Users size={18} className="text-space-500" />
          <h2 className="font-semibold text-slate-800 dark:text-white">People in Space</h2>
        </div>
        <p className="text-sm text-slate-400">Data unavailable</p>
      </div>
    );
  }

  // Group by craft
  const grouped = (people.people || []).reduce((acc, p) => {
    const craft = p.craft || 'Unknown';
    if (!acc[craft]) acc[craft] = [];
    acc[craft].push(p.name);
    return acc;
  }, {});

  const craftColors = {
    ISS: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300',
    Tiangong: 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300',
  };

  return (
    <div className="card p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Users size={18} className="text-space-500" />
          <h2 className="font-semibold text-slate-800 dark:text-white">People in Space</h2>
        </div>
        <div className="flex items-center gap-1.5 bg-space-600 text-white text-xs font-bold px-3 py-1 rounded-full">
          <Rocket size={12} />
          {people.number}
        </div>
      </div>

      {/* Grouped by craft */}
      <div className="space-y-4">
        {Object.entries(grouped).map(([craft, names]) => (
          <div key={craft}>
            <span className={`badge mb-2 ${craftColors[craft] || 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
              {craft} — {names.length}
            </span>
            <ul className="space-y-1">
              {names.map((name) => (
                <li
                  key={name}
                  className="text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-space-400 flex-shrink-0" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
