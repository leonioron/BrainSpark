import type { BrainSparkData, GameMode } from '../types/brainspark';
import { getActiveStreakDisplay } from './date';

export type AchievementIconId =
  | 'sparkles'
  | 'flame'
  | 'target'
  | 'zap'
  | 'compass'
  | 'award'
  | 'shield'
  | 'map'
  | 'star'
  | 'brain'
  | 'puzzle'
  | 'grid'
  | 'gauge'
  | 'crown'
  | 'trophy';

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  icon: AchievementIconId;
  unlocked: boolean;
  current: number;
  target: number;
  unitLabel: string;
}

const ALL_MODES: GameMode[] = [
  'math',
  'stroop',
  'sequence',
  'reflex',
  'pairs',
  'sudoku',
  'jigsaw',
  'pathlink',
];

export function evaluateAchievements(data: BrainSparkData): AchievementItem[] {
  const { profile, sessions, nodeProgress } = data;
  const activeStreak = getActiveStreakDisplay(profile.currentStreak, profile.lastActiveDate);
  const bestStreak = Math.max(activeStreak, profile.longestStreak);
  const bestAccuracy = sessions.reduce((max, s) => Math.max(max, s.accuracy), 0);
  const playedModes = new Set(sessions.map((s) => s.mode));
  const uniqueModesCount = ALL_MODES.filter((m) => playedModes.has(m)).length;

  const progressList = Object.values(nodeProgress);
  const completedNodesCount = progressList.filter((p) => p.completedCount > 0).length;
  const threeStarNodesCount = progressList.filter((p) => p.bestStars >= 3).length;
  const blitzSessionsCount = sessions.filter((s) => s.difficulty === 'blitz').length;
  const puzzleSessionsCount = sessions.filter(
    (s) => s.mode === 'jigsaw' || s.mode === 'pathlink',
  ).length;
  const logicMemorySessionsCount = sessions.filter(
    (s) => s.mode === 'sudoku' || s.mode === 'pairs',
  ).length;
  const hasFastReflex = sessions.some(
    (s) => s.mode === 'reflex' && s.accuracy >= 70 && s.avgReactionMs > 0 && s.avgReactionMs <= 350,
  );

  return [
    {
      id: 'first-step',
      title: 'Primeiro Passo',
      description: 'Conclua sua primeira sessão em qualquer modo.',
      icon: 'sparkles',
      unlocked: sessions.length >= 1,
      current: Math.min(1, sessions.length),
      target: 1,
      unitLabel: 'sessão',
    },
    {
      id: 'sharp-mind',
      title: 'Mente Precisa',
      description: 'Termine um desafio com 90% ou mais de precisão.',
      icon: 'target',
      unlocked: bestAccuracy >= 90,
      current: Math.min(90, bestAccuracy),
      target: 90,
      unitLabel: '%',
    },
    {
      id: 'xp-collector',
      title: 'Colecionador de XP',
      description: 'Acumule 250 XP ao longo dos seus treinos.',
      icon: 'zap',
      unlocked: profile.totalXp >= 250,
      current: Math.min(250, profile.totalXp),
      target: 250,
      unitLabel: 'XP',
    },
    {
      id: 'steady-flame',
      title: 'Chama Constante',
      description: 'Alcance 3 dias seguidos de ofensiva diária.',
      icon: 'flame',
      unlocked: bestStreak >= 3,
      current: Math.min(3, bestStreak),
      target: 3,
      unitLabel: 'dias',
    },
    {
      id: 'full-explorer',
      title: 'Explorador Completo',
      description: 'Pratique pelo menos uma vez em cada um dos 8 jogos.',
      icon: 'compass',
      unlocked: uniqueModesCount >= 8,
      current: uniqueModesCount,
      target: 8,
      unitLabel: 'jogos',
    },
    {
      id: 'perfect-score',
      title: 'Execução Perfeita',
      description: 'Conclua qualquer desafio com 100% de precisão sem erros.',
      icon: 'award',
      unlocked: bestAccuracy >= 100,
      current: Math.min(100, bestAccuracy),
      target: 100,
      unitLabel: '%',
    },
    {
      id: 'veteran-trainer',
      title: 'Rotina de Ferro',
      description: 'Complete 10 sessões de treino registradas no aplicativo.',
      icon: 'shield',
      unlocked: sessions.length >= 10,
      current: Math.min(10, sessions.length),
      target: 10,
      unitLabel: 'sessões',
    },
    {
      id: 'path-pioneer',
      title: 'Desbravador da Trilha',
      description: 'Conclua 6 fases diferentes ao longo da Trilha de Treino.',
      icon: 'map',
      unlocked: completedNodesCount >= 6,
      current: Math.min(6, completedNodesCount),
      target: 6,
      unitLabel: 'fases',
    },
    {
      id: 'three-star-ace',
      title: 'Caçador de Estrelas',
      description: 'Conquiste nota máxima de 3 estrelas em 5 fases da Trilha.',
      icon: 'star',
      unlocked: threeStarNodesCount >= 5,
      current: Math.min(5, threeStarNodesCount),
      target: 5,
      unitLabel: 'fases',
    },
    {
      id: 'hardcore-brain',
      title: 'Alta Voltagem',
      description: 'Conclua 3 desafios na dificuldade máxima de 3 raios.',
      icon: 'brain',
      unlocked: blitzSessionsCount >= 3,
      current: Math.min(3, blitzSessionsCount),
      target: 3,
      unitLabel: 'treinos',
    },
    {
      id: 'puzzle-architect',
      title: 'Mestre dos Puzzles',
      description: 'Complete 3 sessões em Quebra-Cabeça ou Caminho Lógico.',
      icon: 'puzzle',
      unlocked: puzzleSessionsCount >= 3,
      current: Math.min(3, puzzleSessionsCount),
      target: 3,
      unitLabel: 'sessões',
    },
    {
      id: 'logic-guardian',
      title: 'Guardião da Lógica',
      description: 'Conclua 3 sessões em Sudoku Lógico ou Pares de Memória.',
      icon: 'grid',
      unlocked: logicMemorySessionsCount >= 3,
      current: Math.min(3, logicMemorySessionsCount),
      target: 3,
      unitLabel: 'sessões',
    },
    {
      id: 'lightning-reflex',
      title: 'Reflexo Relâmpago',
      description: 'Termine Reflexo Veloz com média de até 350ms e 70%+ de precisão.',
      icon: 'gauge',
      unlocked: hasFastReflex,
      current: hasFastReflex ? 1 : 0,
      target: 1,
      unitLabel: 'treino',
    },
    {
      id: 'weekly-fire',
      title: 'Semana Imbatível',
      description: 'Mantenha uma ofensiva de 7 dias seguidos treinando.',
      icon: 'crown',
      unlocked: bestStreak >= 7,
      current: Math.min(7, bestStreak),
      target: 7,
      unitLabel: 'dias',
    },
    {
      id: 'xp-legend',
      title: 'Lenda 16-Bit',
      description: 'Alcance a marca de 1.000 XP acumulados no BrainSpark.',
      icon: 'trophy',
      unlocked: profile.totalXp >= 1000,
      current: Math.min(1000, profile.totalXp),
      target: 1000,
      unitLabel: 'XP',
    },
  ];
}
