import { useEffect, useState } from 'react';
import { todoService, type TodoFilters } from './services/todoService';
import type { Todo } from './services/todoService';
import { TodoForm } from './components/TodoForm';
import { TodoFilters as TodoFiltersComponent } from './components/TodoFilters';
import { TodoItem } from './components/TodoItem';
import { AuthForm } from './components/AuthForm';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { CheckSquare, BarChart3 } from 'lucide-react';
import { StatsRow } from './components/StatsRow';
import { auth } from './lib/firebase';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  type User as FirebaseUser,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('all');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const [search, setSearch] = useState('');
  const [completedFilter, setCompletedFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [sortBy, setSortBy] = useState<'created_at' | 'due_date' | 'priority' | 'title'>('created_at');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u ?? null);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      loadTodos();
    }
  }, [user, search, completedFilter, priorityFilter, sortBy]);

  useEffect(() => {
    setPage(1);
  }, [search, completedFilter, priorityFilter, sortBy, activeView, todos.length]);

  useEffect(() => {
    if (activeView === 'all') {
      setCompletedFilter('all');
    } else if (activeView === 'active') {
      setCompletedFilter('active');
    } else if (activeView === 'completed') {
      setCompletedFilter('completed');
    }
  }, [activeView]);

  const loadTodos = async () => {
    try {
      setError(null);
      const filters: TodoFilters = {
        search: search || undefined,
        completed: completedFilter === 'all' ? undefined : completedFilter === 'completed',
        priority: priorityFilter === 'all' ? undefined : priorityFilter,
        sortBy,
        sortOrder: 'desc',
      };
      const data = await todoService.getTodos(filters);
      setTodos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load todos');
    }
  };

  const handleSignIn = async (email: string, password: string) => {
    try {
      setError(null);
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to sign in');
    }
  };

  const handleSignUp = async (email: string, password: string) => {
    try {
      setError(null);
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to sign up');
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleGoogleSignIn = async () => {
    try {
      setError(null);
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to sign in with Google');
    }
  };

  const handleCreateTodo = async (todoData: {
    title: string;
    description?: string;
    priority: 'low' | 'medium' | 'high';
    due_date?: string;
  }) => {
    try {
      setError(null);
      await todoService.createTodo(todoData);
      await loadTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create todo');
    }
  };

  const handleToggleComplete = async (id: string, completed: boolean) => {
    try {
      setError(null);
      await todoService.toggleComplete(id, completed);
      await loadTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update todo');
    }
  };

  const handleDeleteTodo = async (id: string) => {
    try {
      setError(null);
      await todoService.deleteTodo(id);
      await loadTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete todo');
    }
  };

  const handleUpdateTodo = async (id: string, updates: {
    title?: string;
    description?: string;
    priority?: 'low' | 'medium' | 'high';
    due_date?: string | null;
  }) => {
    try {
      setError(null);
      await todoService.updateTodo(id, updates);
      await loadTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update todo');
    }
  };

  const location = useLocation();
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  const allTodos = todos;
  const isOverdue = (todo: Todo) =>
    todo.due_date && new Date(todo.due_date) < new Date() && !todo.completed;

  let filteredTodos = todos;
  
  if (activeView === 'active') {
    filteredTodos = allTodos.filter(t => !t.completed && !t.archived);
  } else if (activeView === 'completed') {
    filteredTodos = allTodos.filter(t => t.completed && !t.archived);
  } else if (activeView === 'starred') {
    filteredTodos = allTodos.filter(t => t.starred && !t.archived);
  } else if (activeView === 'overdue') {
    filteredTodos = allTodos.filter(t => isOverdue(t) && !t.archived);
  } else if (activeView === 'archived') {
    filteredTodos = allTodos.filter(t => t.archived);
  } else {
    filteredTodos = allTodos.filter(t => !t.archived);
  }

  const totalPages = Math.max(1, Math.ceil(filteredTodos.length / pageSize));
  const currentPageTodos = filteredTodos.slice((page - 1) * pageSize, page * pageSize);

  const stats = {
    total: allTodos.filter(t => !t.archived).length,
    active: allTodos.filter(t => !t.completed && !t.archived).length,
    completed: allTodos.filter(t => t.completed && !t.archived).length,
    overdue: allTodos.filter(t => isOverdue(t) && !t.archived).length,
    starred: allTodos.filter(t => t.starred && !t.archived).length,
    archived: allTodos.filter(t => t.archived).length,
    completionRate: allTodos.filter(t => !t.archived).length > 0
      ? Math.round((allTodos.filter(t => t.completed && !t.archived).length / allTodos.filter(t => !t.archived).length) * 100)
      : 0,
  };

  const Protected = ({ children }: { children: JSX.Element }) => {
    if (!user) {
      return <Navigate to="/auth" state={{ from: location }} replace />;
    }
    return children;
  };

  const AuthRoute = () => {
    if (user) return <Navigate to="/" replace />;
    return (
      <>
        {error && (
          <div className="fixed top-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}
        <AuthForm onSignIn={handleSignIn} onSignUp={handleSignUp} onGoogleSignIn={handleGoogleSignIn} />
      </>
    );
  };

  const AppRoute = () => (
    <div className="flex h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 overflow-hidden">
      <Sidebar
        stats={stats}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeView={activeView}
        onViewChange={setActiveView}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          userEmail={user?.email || ''}
          onSignOut={handleSignOut}
          onMenuClick={() => setIsSidebarOpen(true)}
          completionRate={stats.completionRate}
          activeCount={stats.active}
        />

        <main className="flex-1 overflow-y-auto">
          <div className="w-full h-screen mx-auto px-6 py-8">
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
                {error}
              </div>
            )}

            {/* Stats Row at Top */}
            <StatsRow stats={stats} />

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Add Task Form */}
              <div className="lg:col-span-1">
                <TodoForm onSubmit={handleCreateTodo} />
              </div>

              {/* Right Column - Filters & Todo List in One Card */}
              <div className="lg:col-span-2">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden" style={{ height: 'calc(100vh - 280px)' }}>
                  {/* Header with Title */}
                  <div className="px-6 py-4 border-b border-gray-200/50 bg-gradient-to-r from-indigo-50/50 to-purple-50/50">
                    <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-3">
                      <BarChart3 size={24} className="text-indigo-600" />
                      {activeView === 'all' ? 'All Tasks' :
                       activeView === 'active' ? 'Active Tasks' :
                       activeView === 'completed' ? 'Completed Tasks' :
                       activeView === 'starred' ? 'Starred Tasks' :
                       activeView === 'overdue' ? 'Overdue Tasks' : 'Archived Tasks'}
                      <span className="text-sm font-normal text-gray-500">({filteredTodos.length})</span>
                    </h2>
                    <TodoFiltersComponent
                      search={search}
                      onSearchChange={setSearch}
                      completedFilter={completedFilter}
                      onCompletedFilterChange={setCompletedFilter}
                      priorityFilter={priorityFilter}
                      onPriorityFilterChange={setPriorityFilter}
                    />
                  </div>

                  {/* Scrollable Task List */}
                  <div className="overflow-y-auto px-6 py-4" style={{ height: 'calc(100% - 180px)' }}>
                    <div className="space-y-3">
              {filteredTodos.length === 0 ? (
                <div className="text-center py-20 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-200/50">
                  <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckSquare size={40} className="text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">No tasks found</h3>
                  <p className="text-gray-500">
                    {search || priorityFilter !== 'all'
                      ? 'Try adjusting your filters'
                      : 'Create your first task to get started!'}
                  </p>
                </div>
              ) : (
                currentPageTodos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggleComplete={handleToggleComplete}
                    onDelete={handleDeleteTodo}
                    onUpdate={handleUpdateTodo}
                  />
                ))
              )}
                    </div>
                  </div>

                  {/* Pagination Footer */}
                  {filteredTodos.length > 0 && (
                    <div className="px-6 py-3 border-t border-gray-200/50 bg-gray-50/50 flex items-center justify-between">
                      <div className="text-sm text-gray-600">
                        Page {page} of {totalPages}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setPage((p) => Math.max(1, p - 1))}
                          disabled={page === 1}
                          className={`px-3 py-1.5 rounded-lg border text-sm ${page === 1 ? 'text-gray-400 border-gray-200' : 'text-gray-700 border-gray-300 hover:bg-gray-50'}`}
                        >
                          Previous
                        </button>
                        <button
                          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                          disabled={page === totalPages}
                          className={`px-3 py-1.5 rounded-lg border text-sm ${page === totalPages ? 'text-gray-400 border-gray-200' : 'text-gray-700 border-gray-300 hover:bg-gray-50'}`}
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );

  return (
    <Routes>
      <Route path="/auth" element={<AuthRoute />} />
      <Route
        path="/"
        element={
          <Protected>
            <AppRoute />
          </Protected>
        }
      />
      <Route path="*" element={<Navigate to={user ? '/' : '/auth'} replace />} />
    </Routes>
  );
}

export default App;
