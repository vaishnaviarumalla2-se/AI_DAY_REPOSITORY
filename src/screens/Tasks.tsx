import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import TaskRow from '../components/TaskRow';
import TaskModal from '../components/TaskModal';
import { initialTasks } from '../data';
import { prioritize } from '../ai';
import type { Category, Priority, Task } from '../types';

type Filter = 'all' | 'active' | 'done';

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filter, setFilter] = useState<Filter>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | Category>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);
  const [aiBusy, setAiBusy] = useState(false);

  const ranked = useMemo(() => prioritize(tasks), [tasks]);

  const toggle = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));

  const save = (data: Omit<Task, 'id' | 'createdAt'>) => {
    if (editing) {
      setTasks((prev) => prev.map((t) => (t.id === editing.id ? { ...t, ...data } : t)));
    } else {
      setTasks((prev) => [{ ...data, id: `u${Date.now()}`, createdAt: Date.now() }, ...prev]);
    }
    setEditing(null);
  };

  const reprioritize = () => {
    setAiBusy(true);
    window.setTimeout(() => {
      setTasks((prev) => [...prioritize(prev)].map((t) => ({ ...t })));
      setAiBusy(false);
    }, 900);
  };

  const remove = (id: string) => setTasks((prev) => prev.filter((t) => t.id !== id));

  const visible = useMemo(() => {
    return ranked.filter((t) => {
      if (filter === 'active' && t.completed) return false;
      if (filter === 'done' && !t.completed) return false;
      if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;
      return true;
    });
  }, [ranked, filter, categoryFilter]);

  const remaining = tasks.filter((t) => !t.completed).length;

  return (
    <div className="space-y-5">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-800">Tasks</h1>
          <p className="mt-1 text-sm text-slate-400">
            {remaining} open · {tasks.length - remaining} done
          </p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lavender-100 text-lavender-700">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
            <path d="M9 6h12M9 12h12M9 18h12" />
            <circle cx="4" cy="6" r="1" fill="currentColor" />
            <circle cx="4" cy="12" r="1" fill="currentColor" />
            <circle cx="4" cy="18" r="1" fill="currentColor" />
          </svg>
        </div>
      </header>

      <section className="card bg-gradient-to-br from-lavender-50 to-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-700">AI Re-ordering</h2>
            <p className="text-xs text-slate-400">Re-rank your day in one tap</p>
          </div>
          <button
            type="button"
            onClick={reprioritize}
            disabled={aiBusy}
            className="flex items-center gap-1.5 rounded-full bg-lavender-600 px-3 py-2 text-[11px] font-bold text-white transition disabled:opacity-60"
          >
            <span className={aiBusy ? 'animate-spin' : ''}>✦</span>
            {aiBusy ? 'Thinking…' : 'Re-order'}
          </button>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-lavender-100">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-lavender-100 text-sm">🧠</span>
          <p className="flex-1 text-xs leading-relaxed text-slate-500">
            {aiBusy
              ? 'Analyzing deadlines, energy and impact…'
              : 'Your top priority is the launch deck — it blocks the team demo. Do it before the afternoon run.'}
          </p>
        </div>
      </section>

      <div className="flex items-center justify-between px-1">
        <div className="flex gap-1.5">
          {(['all', 'active', 'done'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-3 py-1.5 text-[11px] font-semibold capitalize transition ${
                filter === f ? 'bg-lavender-600 text-white' : 'bg-white text-slate-400 ring-1 ring-lavender-100'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as 'all' | Category)}
          aria-label="Filter by category"
          className="rounded-full border border-lavender-200 bg-white px-2 py-1.5 text-[11px] font-semibold text-slate-500 outline-none"
        >
          <option value="all">All categories</option>
          {(Object.keys({ work: 1, personal: 1, health: 1, learning: 1, errands: 1 }) as Category[]).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <section className="space-y-2">
        <h2 className="px-1 text-xs font-bold uppercase tracking-wide text-slate-400">
          {filter === 'done' ? 'Completed' : filter === 'active' ? 'In progress' : 'All tasks'}
        </h2>
        {visible.map((task) => (
          <div key={task.id} className="relative">
            <TaskRow task={task} onToggle={toggle} onSelect={(t) => { setEditing(t); setModalOpen(true); }} />
            <button
              type="button"
              aria-label={`Delete ${task.title}`}
              onClick={() => remove(task.id)}
              className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm ring-1 ring-slate-200 transition hover:bg-rose-50 hover:text-rose-500"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        ))}
        {visible.length === 0 && (
          <div className="card py-10 text-center">
            <p className="text-3xl">✨</p>
            <p className="mt-2 text-sm font-semibold text-slate-600">No tasks here</p>
            <p className="mt-1 text-xs text-slate-400">Change your filter or add a new one.</p>
          </div>
        )}
      </section>

      <button
        type="button"
        onClick={() => {
          setEditing(null);
          setModalOpen(true);
        }}
        className="fixed inset-x-0 bottom-[92px] mx-auto flex h-14 w-[calc(100%-3rem)] max-w-[380px] items-center justify-center gap-2 rounded-2xl bg-lavender-600 text-sm font-bold text-white shadow-lift transition active:scale-[0.98]"
      >
        <span className="text-lg leading-none">+</span> Add task
      </button>

      {modalOpen && (
        <TaskModal
          existing={editing ?? undefined}
          onClose={() => {
            setModalOpen(false);
            setEditing(null);
          }}
          onSave={save}
        />
      )}
    </div>
  );
}