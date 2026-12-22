import { Task } from './types';

const priorityWeight: Record<Task['priority'], number> = {
  high: 5,
  medium: 3,
  low: 1,
};

const categoryWeight: Record<Task['category'], number> = {
  work: 4,
  health: 4,
  personal: 2,
  learning: 3,
  errands: 1,
};

const timeOfDay = (createdAt: number, now: number) => {
  const ageHours = (now - createdAt) / 3600000;
  if (ageHours > 12) return 1.1;
  if (ageHours > 4) return 1;
  return 0.9;
};

export function computeAiScore(task: Task, now: number = Date.now()): number {
  const score =
    task.priority === 'high' ? 45 : task.priority === 'medium' ? 30 : 18;
  const category = categoryWeight[task.category] * 3;
  const duration = Math.min(task.duration, 90) / 10;
  const recency = timeOfDay(task.createdAt, now) * 10;
  const completedPenalty = task.completed ? -35 : 0;

  const raw = score + category + duration + recency + completedPenalty;
  return Math.round(Math.min(99, Math.max(35, raw)));
}

const reasonByCategory: Record<Task['category'], string> = {
  work: 'High-impact work task — schedule it first',
  health: 'Protects your energy for the rest of the day',
  personal: 'Important for wellbeing, fits any slot',
  learning: 'Growth task with flexible timing',
  errands: 'Practical task, best done in a focused block',
};

export function prioritize(tasks: Task[], now: number = Date.now()): Task[] {
  return [...tasks]
    .map((task) => ({
      ...task,
      aiScore: computeAiScore(task, now),
      aiReason: task.completed
        ? 'Completed — nice work'
        : reasonByCategory[task.category],
    }))
    .sort((a, b) => (b.aiScore ?? 0) - (a.aiScore ?? 0));
}