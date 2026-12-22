import { categories } from '../data';
import type { Task } from '../types';

export default function TaskRow({
  task,
  onToggle,
  onSelect,
}: {
  task: Task;
  onToggle: (id: string) => void;
  onSelect: (task: Task) => void;
}) {
  const cat = categories[task.category];

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(task)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(task);
        }
      }}
      className="group flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-lavender-100 transition hover:shadow-md"
    >
      <button
        type="button"
        aria-label={task.completed ? `Mark ${task.title} incomplete` : `Mark ${task.title} complete`}
        aria-pressed={task.completed}
        onClick={(e) => {
          e.stopPropagation();
          onToggle(task.id);
        }}
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition ${
          task.completed
            ? 'border-lavender-500 bg-lavender-500 text-white'
            : 'border-slate-300 bg-white hover:border-lavender-400'
        }`}
      >
        {task.completed && (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 13 4 4L19 7" />
          </svg>
        )}
      </button>

      <div className="min-w-0 flex-1">
        <p className={`truncate text-sm font-semibold ${task.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
          {task.title}
        </p>
        <div className="mt-1 flex items-center gap-2">
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${cat.color}`}>
            {cat.emoji} {cat.label}
          </span>
          <span className="text-[11px] text-slate-400">{task.duration}m</span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <span className="text-[11px] font-bold text-lavender-600">{task.aiScore ?? '–'}</span>
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-slate-300" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="m9 6 6 6-6 6" />
        </svg>
      </div>
    </div>
  );
}