import { Search, Filter } from 'lucide-react';

interface TodoFiltersProps {
  search: string;
  onSearchChange: (search: string) => void;
  completedFilter: 'all' | 'active' | 'completed';
  onCompletedFilterChange: (filter: 'all' | 'active' | 'completed') => void;
  priorityFilter: 'all' | 'low' | 'medium' | 'high';
  onPriorityFilterChange: (priority: 'all' | 'low' | 'medium' | 'high') => void;
  showCompleted?: boolean;
  onShowCompletedChange?: (show: boolean) => void;
}

export function TodoFilters({
  search,
  onSearchChange,
  completedFilter,
  onCompletedFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  showCompleted,
  onShowCompletedChange,
}: TodoFiltersProps) {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md border border-gray-200/50 p-3">
      <div className="flex items-center gap-2 mb-2">
        <Filter size={18} className="text-indigo-600" />
        <h3 className="font-semibold text-gray-800 text-sm">Filters</h3>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {/* Search */}
        <div className="relative w-48">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search..."
            className="w-full pl-8 pr-3 py-1.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-indigo-500 focus:border-transparent outline-none placeholder:text-gray-400"
          />
        </div>

        {/* Priority */}
        <select
          value={priorityFilter}
          onChange={(e) => onPriorityFilterChange(e.target.value as 'all' | 'low' | 'medium' | 'high')}
          className="px-3 py-1.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-indigo-500 focus:border-transparent outline-none cursor-pointer"
        >
          <option value="all">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        {/* Completed Filter */}
        <select
          value={completedFilter}
          onChange={(e) => onCompletedFilterChange(e.target.value as 'all' | 'active' | 'completed')}
          className="px-3 py-1.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:ring-1 focus:ring-indigo-500 focus:border-transparent outline-none cursor-pointer"
        >
          <option value="all">All Tasks</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>

        {/* Show Completed Toggle */}
        {onShowCompletedChange && (
          <label className="flex items-center gap-2 px-3 py-1.5 text-sm bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
            <input
              type="checkbox"
              checked={showCompleted ?? true}
              onChange={(e) => onShowCompletedChange(e.target.checked)}
              className="w-4 h-4 text-indigo-600 rounded focus:ring-1 focus:ring-indigo-500 cursor-pointer"
            />
            <span>Show done</span>
          </label>
        )}
      </div>
    </div>
  );
}
