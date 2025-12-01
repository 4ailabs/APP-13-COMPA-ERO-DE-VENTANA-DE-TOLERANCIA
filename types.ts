export type Zone = 'hyper' | 'window' | 'hypo';

export interface LevelInfo {
  level: number;
  label: string;
  description: string;
  emoji: string;
  zone: Zone;
  colorClass: string;
  bgGradient: string;
}

export interface LogEntry {
  id: string;
  timestamp: number;
  level: number;
  note: string;
  tags: string[];
}

export type View = 'home' | 'history' | 'tips' | 'exercise';

export interface ExerciseConfig {
  name: string;
  durationSeconds: number;
  type: 'breathing' | 'movement' | 'sensory';
  instructions: string[];
}