import { ListTodo, Clock, CheckCircle2, Star, AlertCircle, Archive } from 'lucide-react';

interface StatsRowProps {
  stats: {
    total: number;
    active: number;
    completed: number;
    starred: number;
    overdue: number;
    archived: number;
    completionRate: number;
  };
}

export function StatsRow({ stats }: StatsRowProps) {
  const statCards = [
    { label: 'Total', value: stats.total, icon: ListTodo, color: 'from-indigo-500 to-purple-600', textColor: 'text-indigo-600' },
    { label: 'Active', value: stats.active, icon: Clock, color: 'from-blue-500 to-cyan-600', textColor: 'text-blue-600' },
    { label: 'Completed', value: stats.completed, icon: CheckCircle2, color: 'from-green-500 to-emerald-600', textColor: 'text-green-600' },
    { label: 'Starred', value: stats.starred, icon: Star, color: 'from-yellow-500 to-orange-600', textColor: 'text-yellow-600' },
    { label: 'Overdue', value: stats.overdue, icon: AlertCircle, color: 'from-red-500 to-pink-600', textColor: 'text-red-600' },
    { label: 'Archived', value: stats.archived, icon: Archive, color: 'from-gray-500 to-slate-600', textColor: 'text-gray-600' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
      {statCards.map((stat) => (
        <div
          key={stat.label}
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-4 hover:shadow-xl transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <div className={`p-2 bg-gradient-to-br ${stat.color} rounded-xl shadow-lg`}>
              <stat.icon size={20} className="text-white" />
            </div>
            <div className={`text-3xl font-bold ${stat.textColor}`}>
              {stat.value}
            </div>
          </div>
          <div className="text-sm font-medium text-gray-600">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
