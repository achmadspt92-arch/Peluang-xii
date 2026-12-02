export type SectionId =
  | 'sampul'
  | 'pendahuluan'
  | 'materi'
  | 'simulasi'
  | 'latihan'
  | 'hots'
  | 'refleksi'
  | 'penutup';

export interface SectionMeta {
  id: SectionId;
  number: string;
  label: string;
  shortLabel: string;
  description: string;
  blockClass: string;
  activeRingClass: string;
  badgeTextClass: string;
}

export interface ConceptNode {
  id: string;
  title: string;
  formula: string;
  summary: string;
  details: string[];
  exampleMini: string;
  colorClass: string;
}

export interface MaterialExample {
  id: string;
  topicId: string;
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface QuizQuestion {
  id: number;
  context: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
}

export interface HotsStep {
  label: string;
  prompt: string;
  hint: string;
  answerReveal: string;
}

export interface HotsCase {
  id: string;
  title: string;
  scenario: string;
  question: string;
  options: { label: string; value: string }[];
  correctValue: string;
  steps: HotsStep[];
  conclusion: string;
}

export interface ReflectionData {
  studentName: string;
  studentClass: string;
  ratings: {
    ruangSampel: number;
    peluangTunggal: number;
    kejadianMajemuk: number;
    masalahNyata: number;
  };
  understoodMost: string;
  stillChallenging: string;
  realLifeConnection: string;
}
