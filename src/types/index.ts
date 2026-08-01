export interface LeetCodeStats {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalQuestions: number;
  easyTotal: number;
  mediumTotal: number;
  hardTotal: number;
  acceptanceRate: number;
  ranking: number;
  contributionPoints: number;
  reputation: number;
  streak: number;
  contestRating: number;
  contestsAttended: number;
  recentSubmissions: RecentSubmission[];
  languages: LanguageStat[];
}

export interface RecentSubmission {
  title: string;
  titleSlug: string;
  timestamp: string;
  statusDisplay: string;
  lang: string;
}

export interface LanguageStat {
  languageName: string;
  problemsSolved: number;
}

export interface GFGStats {
  userName: string;
  profileUrl: string;
  fullName: string;
  profilePicture: string;
  instituteRank: number;
  currentStreak: number;
  maxStreak: number;
  codingScore: number;
  monthlyScore: number;
  totalProblemsSolved: number;
  school: number;
  basic: number;
  easy: number;
  medium: number;
  hard: number;
  _fallback?: boolean;
  _static?: boolean;
}

export interface Project {
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  features: string[];
  github: string;
  demo: string;
  image: string;
  color: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string[];
  tech: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  description: string;
  link: string;
  image?: string;
  color: string;
}
