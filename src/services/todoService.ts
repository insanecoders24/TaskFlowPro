import { auth, db } from '../lib/firebase';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from 'firebase/firestore';

export type Todo = {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  due_date: string | null;
  user_id: string;
  created_at: string;
  updated_at: string;
  starred: boolean;
  archived: boolean;
};

type TodoInsert = {
  title: string;
  description?: string | null;
  completed?: boolean;
  priority?: 'low' | 'medium' | 'high';
  due_date?: string | null;
};
type TodoUpdate = Partial<Omit<Todo, 'id' | 'user_id' | 'created_at' | 'updated_at'>> & {
  due_date?: string | null;
};

export interface TodoFilters {
  search?: string;
  completed?: boolean;
  priority?: 'low' | 'medium' | 'high';
  sortBy?: 'created_at' | 'due_date' | 'priority' | 'title';
  sortOrder?: 'asc' | 'desc';
}

export const todoService = {
  async getTodos(filters: TodoFilters = {}): Promise<Todo[]> {
    const user = auth.currentUser;
    if (!user) {
      return [];
    }

    const todosRef = collection(db, 'todo', user.uid, 'items');
    const snapshot = await getDocs(todosRef);
    let todos: Todo[] = snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Todo, 'id'>) }));

    if (filters.search) {
      const s = filters.search.toLowerCase();
      todos = todos.filter(
        (t) =>
          t.title.toLowerCase().includes(s) ||
          (t.description ? t.description.toLowerCase().includes(s) : false)
      );
    }

    if (filters.completed !== undefined) {
      todos = todos.filter((t) => t.completed === filters.completed);
    }

    if (filters.priority) {
      todos = todos.filter((t) => t.priority === filters.priority);
    }

    const sortBy = filters.sortBy || 'created_at';
    const sortOrder = filters.sortOrder || 'desc';
    todos.sort((a, b) => {
      const dir = sortOrder === 'asc' ? 1 : -1;
      const getVal = (t: Todo) => (t[sortBy] ?? '') as any;
      const av = getVal(a);
      const bv = getVal(b);
      if (av === bv) return 0;
      return av > bv ? dir : -dir;
    });

    return todos;
  },

  async getTodoById(id: string): Promise<Todo | null> {
    const user = auth.currentUser;
    if (!user) return null;
    const ref = doc(db, 'todo', user.uid, 'items', id);
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    const data = snap.data() as Omit<Todo, 'id'>;
    return { id: snap.id, ...data };
  },

  async createTodo(todo: Omit<TodoInsert, 'user_id'>): Promise<Todo> {
    const user = auth.currentUser;
    if (!user) {
      throw new Error('User must be authenticated to create todos');
    }

    const now = new Date().toISOString();
    const docRef = await addDoc(collection(db, 'todo', user.uid, 'items'), {
      title: todo.title,
      description: todo.description ?? null,
      priority: todo.priority ?? 'medium',
      due_date: todo.due_date ?? null,
      user_id: user.uid,
      completed: todo.completed ?? false,
      starred: false,
      archived: false,
      created_at: now,
      updated_at: now,
    });

    const created = await this.getTodoById(docRef.id);
    if (!created) throw new Error('Failed to create todo');
    return created;
  },

  async updateTodo(id: string, updates: TodoUpdate): Promise<Todo> {
    const user = auth.currentUser;
    if (!user) throw new Error('Not authenticated');
    const ref = doc(db, 'todo', user.uid, 'items', id);
    await updateDoc(ref, { ...updates, updated_at: new Date().toISOString() });
    const updated = await this.getTodoById(id);
    if (!updated) throw new Error('Failed to update todo');
    return updated;
  },

  async toggleComplete(id: string, completed: boolean): Promise<Todo> {
    return this.updateTodo(id, { completed });
  },

  async deleteTodo(id: string): Promise<void> {
    const user = auth.currentUser;
    if (!user) throw new Error('Not authenticated');
    const ref = doc(db, 'todo', user.uid, 'items', id);
    await deleteDoc(ref);
  }
};
