import { useEffect, useRef, useState } from 'react';
import ProgressRing from '../components/ProgressRing';

const FOCUS_MINUTES = 45;

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function FocusTimer() {
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_MINUTES * 60);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(2);
  const [totalFocus, setTotalFocus] = useState(135);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          setSessions((n) => n + 1);
          setTotalFocus((f) => f + FOCUS_MINUTES);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (secondsLeft !== 0 || sessions === 0) return;
    try {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
      osc.start();
      osc.stop(ctx.currentTime + 0.9);
    } catch {
      /* audio unavailable */
    }
  }, [secondsLeft, sessions]);

  const progress = secondsLeft / (FOCUS_MINUTES * 60);
  const minutes = Math.floor(secondsLeft / 60);
  const isDone = secondsLeft === 0;

  return (
    <div className="space-y-5">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-800">Focus</h1>
          <p className="mt-1 text-sm text-slate-400">One deep-work block at a time</p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lavender-100 text-lavender-700">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
            <circle cx="12" cy="13" r="8" />
            <path d="M12 9v4l2 2M9 2h6" />
          </svg>
        </div>
      </header>

      <section className="card relative overflow-hidden text-center">
        <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-lavender-200/40 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-12 h-44 w-44 rounded-full bg-violet-200/40 blur-2xl" />

        <div className="relative mt-2 flex flex-col items-center">
          <ProgressRing progress={progress} size={220} stroke={10}>
            <div className="flex flex-col items-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-lavender-500">
                {isDone ? 'Session complete' : running ? 'Focusing' : 'Ready'}
              </p>
              <p className="mt-1 text-5xl font-extrabold tabular-nums tracking-tight text-slate-800">
                {isDone ? '00:00' : formatTime(secondsLeft)}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {minutes > 0 ? `${minutes} minute${minutes === 1 ? '' : 's'} left` : 'Starting soon'}
              </p>
            </div>
          </ProgressRing>

          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setRunning((r) => !r);
              }}
              className={`flex h-16 min-w-[150px] items-center justify-center gap-2 rounded-2xl px-6 text-base font-bold text-white shadow-lift transition active:scale-[0.98] ${
                running ? 'bg-rose-500' : 'bg-lavender-600'
              }`}
            >
              {running ? (
                <>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                    <rect x="7" y="5" width="3.5" height="14" rx="1" />
                    <rect x="13.5" y="5" width="3.5" height="14" rx="1" />
                  </svg>
                  Pause
                </>
              ) : isDone ? (
                <>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Resume
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Start focus
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(FOCUS_MINUTES * 60);
              }}
              aria-label="Reset timer"
              className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-slate-500 shadow-sm ring-1 ring-lavender-100 transition active:scale-95"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                <path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-700">Today</h2>
          <span className="rounded-full bg-lavender-100 px-2.5 py-1 text-[11px] font-semibold text-lavender-700">
            {sessions} sessions
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3 text-center">
          {[
            { label: 'Focused', value: `${Math.round(totalFocus / 60 * 10) / 10}h` },
            { label: 'Sessions', value: String(sessions) },
            { label: 'Streak', value: '3' },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl bg-lavender-50 p-3">
              <p className="text-lg font-extrabold text-slate-700">{s.value}</p>
              <p className="text-[10px] uppercase tracking-wide text-slate-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="text-sm font-bold text-slate-700">Suggested task</h2>
        <p className="mt-1 text-xs text-slate-400">Pick this to start your block</p>
        <div className="mt-3 flex items-center gap-3 rounded-2xl bg-lavender-50/60 p-3 ring-1 ring-lavender-100">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-base shadow-sm">📋</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-700">Prepare product launch deck</p>
            <p className="text-[11px] text-slate-400">90 min · high priority</p>
          </div>
          <span className="rounded-full bg-lavender-600 px-3 py-1.5 text-[10px] font-bold text-white">45 min</span>
        </div>
      </section>

      <p className="pb-2 text-center text-[11px] text-slate-400">
        Tip: silence notifications and put your phone face-down for the full block.
      </p>
    </div>
  );
}