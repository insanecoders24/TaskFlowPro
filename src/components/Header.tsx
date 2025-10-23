import { LogOut, User, Menu, Sparkles, Award, Target } from 'lucide-react';

interface HeaderProps {
  userEmail: string;
  onSignOut: () => void;
  onMenuClick: () => void;
  completionRate: number;
  activeCount: number;
}

export function Header({ userEmail, onSignOut, onMenuClick, completionRate, activeCount }: HeaderProps) {
  return (
    <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 sticky top-0 z-40 shadow-sm">
      <div className="w-full mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2.5 hover:bg-gray-100 rounded-xl transition-colors"
              aria-label="Toggle menu"
            >
              <Menu size={24} className="text-gray-700" />
            </button>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 bg-gradient-to-r from-green-50 to-emerald-50 px-4 py-2 rounded-xl border border-green-200/50">
              <Award size={18} className="text-green-600" />
              <span className="text-sm font-semibold text-green-700">{completionRate}% Complete</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-2 rounded-xl border border-blue-200/50">
              <Target size={18} className="text-blue-600" />
              <span className="text-sm font-semibold text-blue-700">{activeCount} Active</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-xl">
              <User size={18} className="text-gray-600" />
              <span className="text-sm text-gray-700">{userEmail}</span>
            </div>
            <button
              onClick={onSignOut}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-colors shadow-md"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
