export type ModuleStatus = 'completed' | 'next-up' | 'pending';

export type VisualToolId = 'gcp' | 'git' | 'lambda' | 'docker' | 'kubernetes';

export type SyncStatus = 'idle' | 'submitting' | 'recorded' | 'error';

export interface QuizQuestion {
  id: string;
  number: number;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  quote?: string;
  visualId?: VisualToolId;
}

export interface CloudModule {
  id: number;
  code: string;
  nosCode: string;
  title: string;
  domain: string;
  questions: QuizQuestion[];
}

export interface ModuleAttempt {
  moduleId: number;
  studentName: string;
  correct: number;
  total: number;
  percentage: number;
  answers: Record<string, number>;
  completedAt: string;
  syncStatus: SyncStatus;
}

export type RankTier = {
  label: 'Cloud Architect' | 'Cloud Engineer' | 'Keep Training';
  tone: 'success' | 'cyan' | 'warning';
  description: string;
};

export function getRankForPercentage(percentage: number): RankTier {
  if (percentage >= 90) {
    return {
      label: 'Cloud Architect',
      tone: 'success',
      description: 'Mastery achieved across architectural design, governance, and production readiness.',
    };
  }
  if (percentage >= 70) {
    return {
      label: 'Cloud Engineer',
      tone: 'cyan',
      description: 'Solid command of core cloud engineering standards and operational practices.',
    };
  }
  return {
    label: 'Keep Training',
    tone: 'warning',
    description: 'Review missed items below and retake this module to strengthen domain mastery.',
  };
}
