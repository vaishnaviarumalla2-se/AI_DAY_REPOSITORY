import { useState } from 'react';
import type { FormEvent } from 'react';
import { categories } from '../data';
import type { Category, Priority, Task } from '../types';

export default function TaskModal({
  onClose,
  onSave,
  existing,
}: {
  onClose: () => void;
  onSave: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  existing?: Task;
}) {
  const [title, setTitle] = useState(existing?.title ?? '');
  const [category, setCategory] = useState<Category>(existing?.category ?? 'work');
  const [priority, setPriority] = useState<Priority>(existing?.priority ?? 'medium');
  const [duration, setDuration] = useState(existing?.duration ?? 30);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onSave({ title: trimmed, category, priority, duration, completed: existing?.completed ?? false });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/40 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={existing ? 'Edit task' : 'Add task'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[420px] rounded-t-3xl bg-white p-6 shadow-lift sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-lavender-200 sm:hidden" />
        <h2 className="text-lg font-bold text-slate-800">{existing ? 'Edit task' : 'New task'}</h2>

        <form onSubmit={submit} className="mt-4 space-y-4">
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs doing?"
            className="w-full rounded-2xl border border-lavender-200 bg-soft-50 px-4 py-3 text-sm outline-none transition focus:border-lavender-400 focus:bg-white"
          />

          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(categories) as Category[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                className={`flex items-center justify-center gap-2 rounded-2xl border px-3 py-2.5 text-xs font-semibold transition ${
                  category === key
                    ? 'border-lavender-500 bg-lavender-50 text-lavender-700'
                    : 'border-slate-200 bg-white text-slate-500'
                }`}
              >
                <span>{categories[key].emoji}</span>
                {categories[key].label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {(['high', 'medium', 'low'] as Priority[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPriority(p)}
                className={`rounded-2xl border px-3 py-2.5 text-xs font-semibold capitalize transition ${
                  priority === p
                    ? 'border-lavender-500 bg-lavender-50 text-lavender-700'
                    : 'border-slate-200 bg-white text-slate-500'
                }`}
              >
                {p}
              </button>
            ))}
            <label className="col-span-2 flex items-center gap-3 rounded-2xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-500">
              Duration
              <select
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="ml-auto rounded-xl border border-slate-200 bg-white px-2 py-1 text-xs"
              >
                {[15, 25, 30, 45, 60, 90].map((d) => (
                  <option key={d} value={d}>
                    {d} min
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-2xl bg-slate-100 py-3.5 text-sm font-semibold text-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-2xl bg-lavender-600 py-3.5 text-sm font-semibold text-white shadow-lift"
            >
              {existing ? 'Save changes' : 'Add task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}