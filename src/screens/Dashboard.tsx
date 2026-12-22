import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import ProgressRing from '../components/ProgressRing';
import WeeklyChart from '../components/WeeklyChart';
import TaskRow from '../components/TaskRow';
import AiPriorityPanel from '../components/AiPriorityPanel';
import TaskModal from '../components/TaskModal';
import { initialTasks, weeklyData } from '../data';
import { prioritize } from '../ai';
import type { Task } from '../types';

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');

  const ranked = useMemo(() => prioritize(tasks), [tasks]);
  const completed = tasks.filter((t) => t.completed).length;
  const total = tasks.length;
  const percent = total ? completed / total : 0;
  const focusMinutes = tasks.reduce((sum, t) => sum + (t.completed ? t.duration : 0), 0);
  const focusHours = (focusMinutes / 60).toFixed(1);

  const toggle = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));

  const openTask = (task: Task) => {
    setEditing(task);
    setModalOpen(true);
  };

  const save = (data: Omit<Task, 'id' | 'createdAt'>) => {
    if (editing) {
      setTasks((prev) => prev.map((t) => (t.id === editing.id ? { ...t, ...data } : t)));
    } else {
      setTasks((prev) => [
        { ...data, id: `u${Date.now()}`, createdAt: Date.now() },
        ...prev,
      ]);
    }
    setEditing(null);
  };

  const visible =
    filter === 'all' ? ranked : filter === 'done' ? ranked.filter((t) => t.completed) : ranked.filter((t) => !t.completed);

  const firstName = 'Ava';

  return (
    <div className="space-y-5">
      <header className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-lavender-600">Monday, December 22</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-800">
            Good morning, {firstName}
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            {completed === total
              ? 'All tasks complete — you crushed it.'
              : `${total - completed} tasks left. Let${completed === 0 ? '' : "'s"} make today count.`}
          </p>
        </div>
        <div className="relative shrink-0">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-lavender-400 to-lavender-600 text-lg font-bold text-white shadow-lift">
            {firstName[0]}
          </div>
          <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
        </div>
      </header>

      <section className="card bg-gradient-to-br from-lavender-50 via-white to-soft-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-700">Today's progress</h2>
            <p className="mt-0.5 text-xs text-slate-400">
              {completed} of {total} tasks done
            </p>
          </div>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-lavender-600 shadow-sm">
            {Math.round(percent * 100)}%
          </span>
        </div>
        <div className="mt-4 flex items-center gap-5">
          <ProgressRing progress={percent} size={96} stroke={9}>
            <span className="text-xl font-extrabold text-slate-800">{Math.round(percent * 100)}%</span>
            <span className="text-[10px] font-medium text-slate-400">done</span>
          </ProgressRing>
          <div className="flex-1 space-y-2.5">
            <Stat label="Focused" value={`${focusHours}h`} hint="deep work time" />
            <Stat label="Tasks completed" value={`${completed}/${total}`} hint="today" />
            <Stat label="Energy" value="High" hint="momentum building" />
          </div>
        </div>
      </section>

      <AiPriorityPanel tasks={tasks} onToggle={toggle} onSelect={openTask} />

      <section className="card">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-700">Weekly productivity</h2>
            <p className="text-xs text-slate-400">Focus hours per day</p>
          </div>
          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
            +12.4%
          </span>
        </div>
        <div className="rounded-2xl bg-soft-50 p-3">
          <WeeklyChart data={weeklyData} height={140} />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <MiniStat value="4h 20m" label="Deep work" />
          <MiniStat value="78%" label="Plan adherence" />
          <MiniStat value="3" label="Streaks" />
        </div>
      </section>

      <section className="card">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-700">Your tasks</h2>
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
            className="rounded-full bg-lavender-100 px-3 py-1 text-[11px] font-bold text-lavender-700"
          >
            + Add
          </button>
        </div>
        <div className="mb-3 flex gap-1.5">
          {(['all', 'active', 'done'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-3 py-1.5 text-[11px] font-semibold capitalize transition ${
                filter === f ? 'bg-lavender-600 text-white' : 'bg-soft-50 text-slate-400'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {visible.slice(0, 5).map((task) => (
            <TaskRow key={task.id} task={task} onToggle={toggle} onSelect={openTask} />
          ))}
          {visible.length === 0 && (
            <p className="py-6 text-center text-sm text-slate-400">Nothing here yet — add a task to get started.</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="mt-4 w-full rounded-2xl border-2 border-dashed border-lavender-200 py-3 text-sm font-semibold text-lavender-600 transition hover:border-lavender-400 hover:bg-lavender-50"
        >
          + Add task
        </button>
      </section>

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

function Stat({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white/70 px-3 py-2">
      <span className="text-xs text-slate-400">{label}</span>
      <span className="text-xs font-bold text-slate-700">
        {value}
        <span className="ml-1 font-normal text-slate-400">{hint}</span>
      </span>
    </div>
  );
}

function MiniStat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-sm font-extrabold text-slate-700">{value}</p>
      <p className="text-[11px] text-slate-400">{label}</p>
    </div>
  );
}