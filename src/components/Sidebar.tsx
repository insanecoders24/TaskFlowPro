import { ListTodo, CheckCircle2, Clock, AlertCircle, X, Star, Archive, Sparkles, Award } from 'lucide-react';

interface SidebarProps {
  stats: {
    total: number;
    active: number;
    completed: number;
    overdue: number;
    starred: number;
    archived: number;
  };
  isOpen: boolean;
  onClose: () => void;
  activeView: string;
  onViewChange: (view: string) => void;
}

export function Sidebar({ stats, isOpen, onClose, activeView, onViewChange }: SidebarProps) {
  const menuItems = [
    { id: 'all', icon: ListTodo, label: 'All Tasks', count: stats.total, color: 'text-indigo-600', bgColor: 'bg-indigo-50' },
    { id: 'active', icon: Clock, label: 'Active', count: stats.active, color: 'text-blue-600', bgColor: 'bg-blue-50' },
    { id: 'completed', icon: CheckCircle2, label: 'Completed', count: stats.completed, color: 'text-green-600', bgColor: 'bg-green-50' },
    { id: 'starred', icon: Star, label: 'Starred', count: stats.starred, color: 'text-yellow-600', bgColor: 'bg-yellow-50' },
    { id: 'overdue', icon: AlertCircle, label: 'Overdue', count: stats.overdue, color: 'text-red-600', bgColor: 'bg-red-50' },
    { id: 'archived', icon: Archive, label: 'Archived', count: stats.archived, color: 'text-gray-600', bgColor: 'bg-gray-50' },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen bg-white/90 backdrop-blur-xl border-r border-gray-200/50 w-80 z-50 transition-transform duration-300 shadow-2xl ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-gray-200/50">
            <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg">
                <Sparkles size={28} className="text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  TaskFlow Pro
                </h1>
                <p className="text-sm text-gray-500">Productivity unleashed</p>
              </div>
            </div>
              <button
                onClick={onClose}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-xl transition-colors"
                aria-label="Close menu"
              >
                <X size={20} className="text-gray-600" />
              </button>
            </div>
          </div>

          <nav className="flex-1 p-4 overflow-y-auto">
            <div className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onViewChange(item.id);
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all transform hover:scale-[1.02] ${
                    activeView === item.id
                      ? `${item.bgColor} ${item.color} font-semibold shadow-md border-2 border-current/20`
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={20} className={activeView === item.id ? item.color : 'text-gray-500'} strokeWidth={2.5} />
                    <span>{item.label}</span>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      activeView === item.id
                        ? 'bg-white/80 text-gray-800'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {item.count}
                  </span>
                </button>
              ))}
            </div>
          </nav>

          <div className="p-4 border-t border-gray-200/50">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-5 text-white shadow-xl">
              <div className="flex items-center gap-2 mb-3">
                <Award size={20} />
                <h3 className="font-bold">Performance</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-indigo-100 text-sm">Completion</span>
                  <span className="text-2xl font-bold">
                    {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
                  </span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-white h-2.5 rounded-full transition-all duration-500 shadow-lg"
                    style={{
                      width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%`,
                    }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3">
                    <div className="text-indigo-100 text-xs mb-1">Pending</div>
                    <div className="text-xl font-bold">{stats.active}</div>
                  </div>
                  <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3">
                    <div className="text-indigo-100 text-xs mb-1">Done</div>
                    <div className="text-xl font-bold">{stats.completed}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
