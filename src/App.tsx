import { useEffect, useState } from 'react';
import Dashboard from './screens/Dashboard';
import Tasks from './screens/Tasks';
import CalendarScreen from './screens/Calendar';
import FocusTimer from './screens/FocusTimer';
import Profile from './screens/Profile';
import BottomNav from './components/BottomNav';
import type { TabId } from './components/BottomNav';

const SCREENS: Record<TabId, React.ComponentType> = {
  dashboard: Dashboard,
  tasks: Tasks,
  calendar: CalendarScreen,
  focus: FocusTimer,
  profile: Profile,
};

export default function App() {
  const [tab, setTab] = useState<TabId>('dashboard');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const map: Record<string, TabId> = {
        '1': 'dashboard',
        '2': 'tasks',
        '3': 'calendar',
        '4': 'focus',
        '5': 'profile',
      };
      if (map[e.key]) setTab(map[e.key]);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const Screen = SCREENS[tab];

  return (
    <div className="min-h-screen bg-soft-100 text-slate-800">
      <div className="mx-auto flex min-h-screen w-full max-w-[420px] flex-col bg-soft-100 shadow-[0_0_60px_-20px_rgba(139,85,240,0.35)] sm:max-w-[430px]">
        <main className="flex-1 overflow-y-auto px-4 pb-40 pt-6">
          <Screen />
        </main>
        <BottomNav active={tab} onChange={setTab} />
      </div>
    </div>
  );
}