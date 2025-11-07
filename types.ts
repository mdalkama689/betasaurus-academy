export type NavItem = 'curriculum' | 'tasks' | 'quiz' | 'activities' | 'casestudies' | 'tools' | 'students' | 'settings' | 'attendance';

export interface Student {
  id: number;
  studentId: string;
  name: string;
  email: string;
  mobile: string;
  address: string;
  avatar: string;
  enrollmentDate: string;
  progress: number;
  tasksCompleted: number;
  totalTasks: number;
  // Certificate-specific fields
  programName: string;
  termStartDate: string;
  termEndDate: string;
  issueDate: string;
  certificateComment: string;
}

// NEW TYPES FOR THE UPDATED CURRICULUM
export interface Topic {
  title: string;
  description: string;
  content: string;
}

export interface Brand {
  name: string;
  logoUrl: string;
  description?: string;
  isDarkModeInverted?: boolean;
  height?: string;
}

export interface Module {
  id: number;
  title: string;
  topics: Topic[];
  caseStudy: Brand[];
  quiz: QuizCard[];
  dailyTask: Task;
  dailyActivity: Activity;
}

export interface Stats {
  liveSessions: number;
  caseStudies: number;
  cheatSheets: number;
  quizzes: number;
}

export interface Milestone {
  id: number;
  title: string;
  duration: string;
  longTitle: string;
  description: string;
  stats: Stats;
  modules: Module[];
}
// END NEW TYPES

export interface CaseStudy {
  id: number;
  category: string;
  company: string;
  challenge: string;
  solution: string;
  results: string;
  keyTakeaway: string;
  moduleId?: number[];
}

export interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export interface QuizCard {
  id: number;
  question: string;
  answer: string;
}

export interface Activity {
  id: number;
  title: string;
  description: string;
}

export interface ToolLink {
  id: number;
  category: string;
  name: string;
  description: string;
  url: string;
}

export interface CertificateSettings {
  companyName: string;
  tagline: string;
  logoUrl: string;
  founderName: string;
  founderTitle: string;
  directorName: string;
  directorTitle: string;
  signatureUrl: string;
  sealUrl: string;
  verifyUrl: string;
  gradeInfo: string;
  primaryColor: string;
  secondaryColor: string;
  textColor: string;
  backgroundColor: string;
}

// NEW TYPES FOR ATTENDANCE
export type AttendanceStatus = 'Present' | 'Absent' | 'Late';

export interface Holiday {
  date: string; // YYYY-MM-DD
  name: string;
}

export type DailyAttendance = {
  [studentId: number]: AttendanceStatus;
};

export type AttendanceData = {
  [date: string]: DailyAttendance; // date is YYYY-MM-DD
};