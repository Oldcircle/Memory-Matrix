export enum AppView {
  DASHBOARD = 'DASHBOARD',
  GAME = 'GAME',
}

export enum GameState {
  IDLE = 'IDLE',
  PREVIEW = 'PREVIEW',
  INPUT = 'INPUT',
  SUCCESS = 'SUCCESS',
  GAME_OVER = 'GAME_OVER',
}

export enum Language {
  EN = 'EN',
  CN = 'CN',
}

export interface Tile {
  id: number;
  isActive: boolean; // Is part of the pattern
  isSelected: boolean; // User clicked it
  isMistake: boolean; // User clicked it but was wrong
}

export interface LevelConfig {
  gridSize: number; // e.g., 3 for 3x3
  activeCount: number; // Number of tiles to memorize
  previewDuration: number; // ms
}

export interface Translations {
  title: string;
  subtitle: string;
  startGame: string;
  howToPlay: string;
  rule1: string;
  rule2: string;
  rule3: string;
  score: string;
  level: string;
  lives: string;
  gameOver: string;
  finalScore: string;
  restart: string;
  backHome: string;
  memorize: string;
  repeat: string;
  perfect: string;
  wrong: string;
}
