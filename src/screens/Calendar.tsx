import { useMemo, useState } from 'react';
import { categories } from '../data';
import type { Task } from '../types';

interface TaskWithDay extends Task {
  day: number;
}

const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function buildMonth(year: number, month: number): (number | null)[] {
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array(offset).fill(null);
  for (let d = 1; d <= days; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export default function Calendar() {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState<number>(today.getDate());
  const [tasks] = useState<TaskWithDay[]>(() =>
    Array.from({ length: 14 }, (_, i) => {
      const day = i + 1;
      return {
        id: `c${i}`,
        title: i % 3 === 0 ? 'Standup sync' : i % 3 === 1 ? 'Deep work block' : 'Grocery run',
        category: (i % 3 === 0 ? 'work' : i % 3 === 1 ? 'health' : 'errands') as Task['category'],
        priority: (i % 2 === 0 ? 'high' : 'medium') as Task['priority'],
        duration: i % 3 === 0 ? 30 : i % 3 === 1 ? 90 : 20,
        completed: i % 4 === 0,
        createdAt: Date.now(),
        day,
      };
    }),
  );

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const cells = useMemo(() => buildMonth(year, month), [year, month]);
  const monthLabel = `${MONTH_NAMES[month]} ${year}`;

  const selectedTasks = tasks.filter((t) => t.day === selected);
  const daysWithTasks = new Set(tasks.map((t) => t.day));
  const monthTotal = tasks.length;

  const shift = (delta: number) => {
    const d = new Date(year, month + delta, 1);
    setViewDate(d);
  };

  return (
    <div className="space-y-5">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-800">Calendar</h1>
          <p className="mt-1 text-sm text-slate-400">{monthLabel}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => shift(-1)}
            aria-label="Previous month"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-slate-500 shadow-sm ring-1 ring-lavender-100"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => shift(1)}
            aria-label="Next month"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-slate-500 shadow-sm ring-1 ring-lavender-100"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </header>

      <section className="card !p-4">
        <div className="grid grid-cols-7 gap-1 text-center">
          {WEEK.map((d) => (
            <span key={d} className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
              {d}
            </span>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-7 gap-1">
          {cells.map((day, i) => {
            if (day === null) return <div key={`e${i}`} className="aspect-square" />;
            const has = daysWithTasks.has(day);
            const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
            const isSelected = day === selected;
            return (
              <button
                key={`d${day}`}
                type="button"
                onClick={() => setSelected(day)}
                className={`relative flex aspect-square flex-col items-center justify-center rounded-2xl text-sm font-semibold transition ${
                  isSelected
                    ? 'bg-lavender-600 text-white shadow-card'
                    : isToday
                      ? 'bg-lavender-50 text-lavender-700'
                      : 'text-slate-600 hover:bg-lavender-50'
                }`}
              >
                {day}
                {has && (
                  <span
                    className={`absolute bottom-1 h-1 w-1 rounded-full ${
                      isSelected ? 'bg-white' : 'bg-lavender-400'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section className="card">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-700">
            {selected === today.getDate() ? 'Today' : `${selected} ${MONTH_NAMES[month]}`}
          </h2>
          <span className="rounded-full bg-lavender-100 px-2.5 py-1 text-[11px] font-semibold text-lavender-700">
            {selectedTasks.length} task{selectedTasks.length === 1 ? '' : 's'}
          </span>
        </div>

        <div className="mt-3 space-y-2">
          {selectedTasks.map((t) => {
            const cat = categories[t.category];
            return (
              <div key={t.id} className="flex items-center gap-3 rounded-2xl bg-lavender-50/60 p-3 ring-1 ring-lavender-100">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-sm shadow-sm">
                  {cat.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <p className={`truncate text-sm font-semibold ${t.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                    {t.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {cat.label} · {t.duration} min
                  </p>
                </div>
                <span
                  className={`rounded-full px-2 py-1 text-[10px] font-bold uppercase ${
                    t.priority === 'high'
                      ? 'bg-rose-100 text-rose-600'
                      : t.priority === 'medium'
                        ? 'bg-amber-100 text-amber-600'
                        : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {t.priority}
                </span>
              </div>
            );
          })}
          {selectedTasks.length === 0 && (
            <div className="rounded-2xl border border-dashed border-lavender-200 py-8 text-center">
              <p className="text-2xl">🗓️</p>
              <p className="mt-1 text-sm text-slate-400">Nothing scheduled this day</p>
            </div>
          )}
        </div>
      </section>

      <section className="card bg-gradient-to-br from-lavender-600 to-violet-600 text-white">
        <h2 className="text-sm font-bold">This month</h2>
        <div className="mt-3 grid grid-cols-3 gap-3 text-center">
          {[
            { label: 'Tasks', value: String(monthTotal) },
            { label: 'Completed', value: String(tasks.filter((t) => t.completed).length) },
            { label: 'Total hrs', value: `${(monthTotal * 45) / 60}` },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl bg-white/15 p-3 backdrop-blur-sm">
              <p className="text-lg font-extrabold">{s.value}</p>
              <p className="text-[10px] uppercase tracking-wide text-white/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}