/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum EGBLevel {
  FIFTH = '5to EGB',
  SIXTH = '6to EGB',
  SEVENTH = '7mo EGB',
}

export enum ExerciseType {
  MATCH = 'MATCH',
  GRAMMAR = 'GRAMMAR',
  LISTENING = 'LISTENING',
  SPEAKING = 'SPEAKING',
}

export interface UserStats {
  hearts: number;
  diamonds: number;
  streak: number;
  xp: number;
  level: number;
}

export interface LessonNode {
  id: string;
  id_title: string;
  status: 'locked' | 'completed' | 'current';
  icon: string;
  topic: string;
}

export interface LevelBiome {
  level: EGBLevel;
  mcer: string;
  title: string;
  description: string;
  image: string;
  progress: number;
  locked: boolean;
  theme: string;
}
