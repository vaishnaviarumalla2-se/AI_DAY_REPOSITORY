import { useState } from 'react';

function WeekBars() {
  const data = [
    { day: 'M', pct: 62 },
    { day: 'T', pct: 85 },
    { day: 'W', pct: 48 },
    { day: 'T', pct: 72 },
    { day: 'F', pct: 90 },
    { day: 'S', pct: 35 },
    { day: 'S', pct: 55 },
  ];
  return (
    <div className="flex h-24 items-end gap-2">
      {data.map((d, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-1">
          <div className="flex h-full w-full flex-col justify-end">
            <div
              className={`w-full rounded-full ${i === 4 ? 'bg-lavender-500' : 'bg-lavender-200'}`}
              style={{ height: `${d.pct}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Profile() {
  const [notifications, setNotifications] = useState(true);
  const [weeklyReminder, setWeeklyReminder] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const toggles = [
    { key: 'notifications', label: 'Task reminders', desc: 'Morning digest and deadline nudges', value: notifications, set: setNotifications },
    { key: 'weekly', label: 'Weekly review', desc: 'Every Sunday at 7pm', value: weeklyReminder, set: setWeeklyReminder },
  ];

  return (
    <div className="space-y-5">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-800">Profile</h1>
        <button
          type="button"
          aria-label="Settings"
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-500 shadow-sm ring-1 ring-lavender-100"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z" />
          </svg>
        </button>
      </header>

      <section className="card flex items-center gap-4">
        <div className="relative">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-lavender-300 to-violet-400 text-2xl font-extrabold text-white shadow-lift">
            AV
          </div>
          <span className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full border-2 border-white bg-emerald-400" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-bold text-slate-800">Ava Chen</h2>
          <p className="text-sm text-slate-400">ava.chen@example.com</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-lavender-100 px-2.5 py-1 text-[10px] font-semibold text-lavender-700">Deep work enthusiast</span>
            <span className="rounded-full bg-soft-200 px-2.5 py-1 text-[10px] font-semibold text-slate-500">Day planner beta</span>
          </div>
        </div>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-slate-700">This week</h2>
        <div className="mt-3">
          <WeekBars />
          <div className="mt-1 flex gap-2">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <span key={i} className="flex-1 text-center text-[10px] text-slate-400">{d}</span>
            ))}
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 text-center">
          <div className="rounded-2xl bg-lavender-50 p-3">
            <p className="text-lg font-extrabold text-slate-700">12.4h</p>
            <p className="text-[10px] uppercase tracking-wide text-slate-400">Focused</p>
          </div>
          <div className="rounded-2xl bg-lavender-50 p-3">
            <p className="text-lg font-extrabold text-slate-700">78%</p>
            <p className="text-[10px] uppercase tracking-wide text-slate-400">Plan adherence</p>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-700">Preferences</h2>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Notifications</span>
        </div>
        <div className="mt-2 divide-y divide-lavender-100/70">
          {toggles.map((t) => (
            <div key={t.key} className="flex items-center gap-3 py-3">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-700">{t.label}</p>
                <p className="text-[11px] text-slate-400">{t.desc}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={t.value}
                onClick={() => t.set(!t.value)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${t.value ? 'bg-lavender-500' : 'bg-slate-200'}`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                    t.value ? 'left-[22px]' : 'left-0.5'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lavender-100 text-base">🎨</div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-700">Appearance</p>
            <p className="text-[11px] text-slate-400">Light · Lavender theme</p>
          </div>
          <span className="rounded-full bg-soft-200 px-2.5 py-1 text-[10px] font-semibold text-slate-500">Light</span>
        </div>
      </section>

      <section className="card">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-700">About</h2>
          <span className="text-[10px] text-slate-400">v1.0.0</span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-400">
          AI Day Planner helps you decide what matters, focus deeply, and finish what matters today.
          Built with React, TypeScript and Tailwind CSS.
        </p>
      </section>

      <button
        type="button"
        className="w-full rounded-2xl bg-white py-3.5 text-sm font-semibold text-rose-500 shadow-sm ring-1 ring-lavender-100"
      >
        Log out
      </button>
    </div>
  );
}