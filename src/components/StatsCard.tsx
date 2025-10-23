import { TrendingUp } from 'lucide-react';

interface StatsCardProps {
  stats: {
    total: number;
    active: number;
    completed: number;
    completionRate: number;
  };
}

export function StatsCard({ stats }: StatsCardProps) {
  return (
    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-xl border border-indigo-400/50 p-6 text-white">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp size={20} />
        <h3 className="font-bold">Quick Stats</h3>
      </div>
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-indigo-100 text-sm">Total Tasks</span>
          <span className="text-2xl font-bold">{stats.total}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-indigo-100 text-sm">Completion Rate</span>
          <span className="text-2xl font-bold">{stats.completionRate}%</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
          <div
            className="bg-white h-2 rounded-full transition-all duration-500"
            style={{ width: `${stats.completionRate}%` }}
          />
        </div>
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
            <div className="text-indigo-100 text-xs mb-1">Active</div>
            <div className="text-xl font-bold">{stats.active}</div>
          </div>
          <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
            <div className="text-indigo-100 text-xs mb-1">Completed</div>
            <div className="text-xl font-bold">{stats.completed}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
