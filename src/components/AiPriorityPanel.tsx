import { categories } from '../data';
import { prioritize } from '../ai';
import type { Task } from '../types';

const badgeColors: Record<string, string> = {
  critical: 'bg-rose-100 text-rose-600',
  high: 'bg-lavender-100 text-lavender-700',
  medium: 'bg-amber-100 text-amber-700',
  low: 'bg-slate-100 text-slate-500',
};

export default function AiPriorityPanel({
  tasks,
  onToggle,
  onSelect,
}: {
  tasks: Task[];
  onToggle: (id: string) => void;
  onSelect: (task: Task) => void;
}) {
  const ranked = prioritize(tasks);
  const top = ranked.slice(0, 4);
  const openCount = tasks.filter((t) => !t.completed).length;

  return (
    <section className="card">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-lavender-400 to-lavender-600 text-sm">
              ✦
            </span>
            <h2 className="text-base font-bold text-slate-800">AI Priority</h2>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Ranked by impact, deadlines and energy fit
          </p>
        </div>
        <span className="rounded-full bg-lavender-100 px-2.5 py-1 text-[11px] font-semibold text-lavender-700">
          {openCount} open
        </span>
      </div>

      <div className="space-y-2">
        {top.map((task, i) => {
          const cat = categories[task.category];
          const tier = i === 0 ? 'critical' : i === 1 ? 'high' : i === 2 ? 'medium' : 'low';
          return (
            <div
              key={task.id}
              className="flex items-center gap-3 rounded-2xl bg-soft-50 p-3 ring-1 ring-lavender-100"
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${
                  i === 0 ? 'bg-lavender-600 text-white' : 'bg-white text-lavender-600 ring-1 ring-lavender-200'
                }`}
              >
                {i + 1}
              </span>

              <button
                type="button"
                onClick={() => onToggle(task.id)}
                aria-pressed={task.completed}
                aria-label={`Toggle ${task.title}`}
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
                  task.completed
                    ? 'border-lavender-500 bg-lavender-500 text-white'
                    : 'border-slate-300 bg-white'
                }`}
              >
                {task.completed && (
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 13 4 4L19 7" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                onClick={() => onSelect(task)}
                className="min-w-0 flex-1 text-left"
              >
                <span className={`block truncate text-sm font-semibold ${task.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                  {task.title}
                </span>
                <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-400">
                  <span>{cat.emoji}</span>
                  <span className="truncate">{task.aiReason}</span>
                </span>
              </button>

              <div className="shrink-0 text-right">
                <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${badgeColors[tier]}`}>
                  {task.aiScore}
                </span>
                <p className="mt-1 text-[10px] text-slate-400">score</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}