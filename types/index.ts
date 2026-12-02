export interface User {
  id: string;
  name: string;
  email: string;
  organization: string | null;
  createdAt: string;
}

export interface Log {
  id: string;
  date: string;
  hours: number;
  followUps: number;
  sessions: number;
  notes: string | null;
  createdAt: string;
}

export interface WeeklyData {
  name: string;
  hours: number;
  followUps: number;
  sessions: number;
}

export interface MonthlyStats {
  totalHours: number;
  totalFollowUps: number;
  totalSessions: number;
  totalLogs: number;
  averageHoursPerLog: number;
}
