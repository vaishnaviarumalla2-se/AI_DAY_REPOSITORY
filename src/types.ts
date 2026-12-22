export type Category = 'work' | 'personal' | 'health' | 'learning' | 'errands';

export type Priority = 'high' | 'medium' | 'low';

export interface Task {
  id: string;
  title: string;
  category: Category;
  priority: Priority;
  duration: number; // minutes
  completed: boolean;
  aiScore?: number;
  aiReason?: string;
  createdAt: number;
}

export interface DayPlan {
  date: string;
  focusMinutes: number;
  completedCount: number;
  totalCount: number;
}