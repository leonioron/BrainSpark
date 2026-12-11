import {
  Calculator,
  Grid3X3,
  Layers,
  Palette,
  Puzzle,
  Route,
  Table2,
  Zap,
} from 'lucide-react';
import type { GameMode } from '../types/brainspark';

interface ModeIconProps {
  mode: GameMode;
  className?: string;
}

export function ModeIcon({ mode, className = 'h-5 w-5' }: ModeIconProps) {
  switch (mode) {
    case 'math':
      return <Calculator className={className} />;
    case 'stroop':
      return <Palette className={className} />;
    case 'sequence':
      return <Grid3X3 className={className} />;
    case 'reflex':
      return <Zap className={className} />;
    case 'pairs':
      return <Layers className={className} />;
    case 'sudoku':
      return <Table2 className={className} />;
    case 'jigsaw':
      return <Puzzle className={className} />;
    case 'pathlink':
      return <Route className={className} />;
  }
}

export function getModeAccentClasses(mode: GameMode): {
  iconBox: string;
  text: string;
  bar: string;
} {
  switch (mode) {
    case 'math':
      return {
        iconBox: 'rounded-xl bg-amber-500/15 text-amber-400 border-amber-500/25',
        text: 'text-amber-400',
        bar: 'bg-amber-500',
      };
    case 'stroop':
      return {
        iconBox: 'rounded-xl bg-sky-500/15 text-sky-400 border-sky-500/25',
        text: 'text-sky-400',
        bar: 'bg-sky-500',
      };
    case 'sequence':
      return {
        iconBox: 'rounded-xl bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
        text: 'text-emerald-400',
        bar: 'bg-emerald-500',
      };
    case 'reflex':
      return {
        iconBox: 'rounded-xl bg-rose-500/15 text-rose-400 border-rose-500/25',
        text: 'text-rose-400',
        bar: 'bg-rose-500',
      };
    case 'pairs':
      return {
        iconBox: 'rounded-xl bg-violet-500/15 text-violet-400 border-violet-500/25',
        text: 'text-violet-400',
        bar: 'bg-violet-500',
      };
    case 'sudoku':
      return {
        iconBox: 'rounded-xl bg-cyan-500/15 text-cyan-400 border-cyan-500/25',
        text: 'text-cyan-400',
        bar: 'bg-cyan-500',
      };
    case 'jigsaw':
      return {
        iconBox: 'rounded-xl bg-orange-500/15 text-orange-400 border-orange-500/25',
        text: 'text-orange-400',
        bar: 'bg-orange-500',
      };
    case 'pathlink':
      return {
        iconBox: 'rounded-xl bg-lime-500/15 text-lime-400 border-lime-500/25',
        text: 'text-lime-400',
        bar: 'bg-lime-500',
      };
  }
}
