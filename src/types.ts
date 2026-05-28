export interface Task {
  id: string;
  title: string;
  description: string;
  points: number;
  completed: boolean;
  category: 'Windmill' | 'Flare' | 'Headspin' | 'Swipe' | 'Airflare' | 'General';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Master';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string; // lucide icon identifier
  unlocked: boolean;
  unlockedAt?: string;
  pointsValue: number;
  progress: number; // 0 to 100
  targetType: string;
}

export interface TrainingSession {
  id: string;
  title: string;
  time: string;
  date: string; // YYYY-MM-DD
  trainer: string;
  type: 'Power Move Intensive' | 'Power Move Basics' | 'Open Practice' | 'Solo Workout' | 'Kids Break';
  capacity: number;
  enrolledStudentsCount: number;
  isEnrolled: boolean;
  pointsReward: number;
}

export interface PowerMoveTutorial {
  id: string;
  name: string;
  russianName: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Extreme';
  description: string;
  preRequisites: string[];
  steps: string[];
  safetyTips: string[];
  tipsForSpeed: string;
}

export interface VideoClip {
  id: string;
  title: string;
  studentNickname: string;
  moveName: string;
  videoUrl: string; // simulated or iframe yt
  likes: number;
  commentsCount: number;
  dateAdded: string;
  isApprovedByTrainer: boolean;
}

export interface Track {
  id: string;
  title: string;
  bpm: number;
  duration: string;
  category: 'Breakbeat' | 'Funk' | 'Electro' | 'Hip-Hop';
  url?: string;
}

export interface CoachMessage {
  id: string;
  sender: 'user' | 'coach';
  text: string;
  timestamp: string;
}

export interface Student {
  id: string;
  nickname: string;
  realName: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Pro';
  points: number;
  completedTasksCount: number;
  avatarSeed: string; // for custom visual rendering
  focusElement: string;
  joinDate: string;
  tasks: Task[];
  achievements: Achievement[];
}
