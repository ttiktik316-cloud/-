
export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT',
  PARENT = 'PARENT'
}

export interface Student {
  id: string;
  name: string;
  grade: string;
  attendanceRate: number;
  gpa: number;
  status: 'active' | 'absent' | 'suspended';
  avatarUrl?: string;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  load: number; // hours per week
}

export interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  dailyAttendance: number; // percentage
  revenue: number;
}

export interface ScheduleItem {
  day: string;
  time: string;
  subject: string;
  teacher: string;
  room: string;
}

export type ViewState = 'DASHBOARD' | 'STUDENTS' | 'TEACHERS' | 'SCHEDULE' | 'FINANCE' | 'AI_ASSISTANT' | 'SETTINGS' | 'LIBRARY' | 'TRANSPORT';
