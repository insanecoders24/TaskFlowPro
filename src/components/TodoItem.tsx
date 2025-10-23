import { useState } from 'react';
import { Check, Trash2, Edit2, X, Save, Calendar as CalendarIcon, AlertCircle, Star, Archive, RotateCcw } from 'lucide-react';
import type { Todo as TodoType } from '../services/todoService';

interface TodoItemProps {
  todo: TodoType;
  onToggleComplete: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: {
    title?: string;
    description?: string;
    priority?: 'low' | 'medium' | 'high';
    due_date?: string | null;
    starred?: boolean;
    archived?: boolean;
  }) => void;
}

export function TodoItem({ todo, onToggleComplete, onDelete, onUpdate }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');
  const [editPriority, setEditPriority] = useState(todo.priority);
  const [editDueDate, setEditDueDate] = useState(todo.due_date?.split('T')[0] || '');

  const handleSave = () => {
    if (!editTitle.trim()) return;

    onUpdate(todo.id, {
      title: editTitle.trim(),
      description: editDescription.trim() || undefined,
      priority: editPriority,
      due_date: editDueDate || null,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setEditPriority(todo.priority);
    setEditDueDate(todo.due_date?.split('T')[0] || '');
    setIsEditing(false);
  };

  const priorityColors = {
    high: 'bg-red-100 text-red-700 border-red-300',
    medium: 'bg-amber-100 text-amber-700 border-amber-300',
    low: 'bg-emerald-100 text-emerald-700 border-emerald-300',
  } as const;

  const priorityGradients = {
    high: 'from-red-50 to-red-100',
    medium: 'from-amber-50 to-amber-100',
    low: 'from-emerald-50 to-emerald-100',
  } as const;

  const isOverdue = todo.due_date && new Date(todo.due_date) < new Date() && !todo.completed;

  if (isEditing) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-100">
        <div className="space-y-4">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            autoFocus
          />

          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            placeholder="Description"
            rows={2}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
          />

          <div className="flex gap-4">
            <div className="flex-1">
              <select
                value={editPriority}
                onChange={(e) => setEditPriority(e.target.value as 'low' | 'medium' | 'high')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="flex-1">
              <input
                type="date"
                value={editDueDate}
                onChange={(e) => setEditDueDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <Save size={18} />
              Save
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <X size={18} />
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`group bg-gradient-to-br ${priorityGradients[todo.priority]} backdrop-blur-sm rounded-2xl shadow-md hover:shadow-xl border border-gray-200/50 p-5 transition-all ${
      todo.completed ? 'opacity-60' : ''
    } ${todo.starred ? 'ring-2 ring-yellow-400/50' : ''}`}>
      <div className="flex items-start gap-4">
        <button
          onClick={() => onToggleComplete(todo.id, !todo.completed)}
          className={`mt-0.5 flex-shrink-0 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all transform active:scale-90 ${
            todo.completed
              ? 'bg-gradient-to-br from-green-500 to-emerald-600 border-green-500 shadow-lg shadow-green-500/30'
              : 'border-gray-400 hover:border-indigo-500 hover:shadow-lg hover:shadow-indigo-500/20'
          }`}
        >
          {todo.completed && <Check size={16} className="text-white font-bold" />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-2">
            <h3 className={`text-lg font-bold text-gray-900 ${
              todo.completed ? 'line-through text-gray-600' : ''
            }`}>
              {todo.title}
            </h3>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => onUpdate(todo.id, { starred: !todo.starred })}
                className={`p-1.5 rounded-lg transition-all transform hover:scale-110 ${
                  todo.starred ? 'text-yellow-500' : 'text-gray-400 hover:text-yellow-500'
                }`}
              >
                <Star size={18} fill={todo.starred ? 'currentColor' : 'none'} strokeWidth={2.5} />
              </button>
              <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${priorityColors[todo.priority]}`}>
                {todo.priority.toUpperCase()}
              </span>
              {isOverdue && (
                <span className="px-2.5 py-1 rounded-full text-xs font-bold border-2 bg-red-100 text-red-700 border-red-300 flex items-center gap-1 animate-pulse">
                  <AlertCircle size={12} /> Overdue
                </span>
              )}
            </div>
          </div>

          {todo.description && (
            <p className={`text-sm text-gray-700 mb-3 ${todo.completed ? 'line-through text-gray-500' : ''}`}>
              {todo.description}
            </p>
          )}

          <div className="flex items-center justify-between pt-2 border-t border-gray-300/50">
            <div className="flex items-center gap-2 text-xs text-gray-600 flex-wrap">
              {todo.due_date && (
                <span className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border font-medium ${
                  isOverdue ? 'bg-red-100 text-red-700 border-red-300' : 'bg-white/50 text-gray-700 border-gray-300'
                }`}>
                  <CalendarIcon size={12} /> {new Date(todo.due_date).toLocaleDateString()}
                </span>
              )}
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg border bg-white/50 text-gray-600 border-gray-300 font-medium">
                {new Date(todo.created_at).toLocaleDateString()}
              </span>
            </div>

            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-all transform hover:scale-110"
                title="Edit"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={() => onUpdate(todo.id, { archived: !todo.archived })}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-all transform hover:scale-110"
                title={todo.archived ? 'Unarchive' : 'Archive'}
              >
                {todo.archived ? <RotateCcw size={16} /> : <Archive size={16} />}
              </button>
              <button
                onClick={() => onDelete(todo.id)}
                className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all transform hover:scale-110"
                title="Delete"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
