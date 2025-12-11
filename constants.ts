import { Language, Translations } from './types';

export const TEXT: Record<Language, Translations> = {
  [Language.EN]: {
    title: 'NEON MEMORY MATRIX',
    subtitle: 'CYBERPUNK VISUAL RECALL SYSTEM',
    startGame: 'INITIATE SEQUENCE',
    howToPlay: 'SYSTEM INSTRUCTIONS',
    rule1: 'OBSERVE the glowing neon pattern.',
    rule2: 'MEMORIZE the coordinates.',
    rule3: 'REPLICATE the pattern to advance.',
    score: 'SCORE',
    level: 'LEVEL',
    lives: 'INTEGRITY',
    gameOver: 'SYSTEM FAILURE',
    finalScore: 'FINAL EFFICIENCY',
    restart: 'REBOOT SYSTEM',
    backHome: 'ABORT TO MENU',
    memorize: 'OBSERVE PATTERN',
    repeat: 'INPUT SEQUENCE',
    perfect: 'SEQUENCE ACCEPTED',
    wrong: 'ERROR DETECTED',
  },
  [Language.CN]: {
    title: '霓虹记忆矩阵',
    subtitle: '赛博朋克视觉回溯系统',
    startGame: '启动序列',
    howToPlay: '系统指令',
    rule1: '观察发光的霓虹图案。',
    rule2: '记忆坐标位置。',
    rule3: '复原图案以晋级下一层。',
    score: '得分',
    level: '层级',
    lives: '系统完整度',
    gameOver: '系统崩溃',
    finalScore: '最终效率值',
    restart: '重启系统',
    backHome: '返回主菜单',
    memorize: '观察图案',
    repeat: '输入序列',
    perfect: '序列确认',
    wrong: '检测到错误',
  },
};

export const INITIAL_LIVES = 3;
export const BASE_SCORE = 100;
