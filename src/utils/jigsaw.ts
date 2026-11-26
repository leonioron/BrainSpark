import type { DifficultyTier } from '../types/brainspark';

export type JigsawArtId = 'castle' | 'rocket' | 'lighthouse' | 'temple';

export interface JigsawPuzzle {
  artId: JigsawArtId;
  artTitle: string;
  cols: number;
  rows: number;
  totalPieces: number;
  /** order[slotIndex] = originalPieceIndex */
  initialOrder: number[];
  optimalSwaps: number;
}

const ART_CATALOG: { id: JigsawArtId; title: string }[] = [
  { id: 'castle', title: 'Castelo do Sol' },
  { id: 'rocket', title: 'Nave Galáctica' },
  { id: 'lighthouse', title: 'Ilha do Farol' },
  { id: 'temple', title: 'Templo Esmeralda' },
];

export function getJigsawDimensions(difficulty: DifficultyTier): {
  cols: number;
  rows: number;
  totalPieces: number;
} {
  if (difficulty === 'warmup') return { cols: 4, rows: 2, totalPieces: 8 };
  if (difficulty === 'standard') return { cols: 4, rows: 4, totalPieces: 16 };
  return { cols: 4, rows: 6, totalPieces: 24 };
}

/**
 * Minimum swaps required to sort a permutation back to [0, 1, ..., n-1]
 * using permutation cycle decomposition: n - numberOfCycles.
 */
export function countMinimumSwaps(order: number[]): number {
  const n = order.length;
  const visited = new Array<boolean>(n).fill(false);
  let cycles = 0;

  for (let i = 0; i < n; i += 1) {
    if (visited[i]) continue;
    cycles += 1;
    let cur = i;
    while (!visited[cur]) {
      visited[cur] = true;
      cur = order[cur];
    }
  }
  return n - cycles;
}

export function countCorrectPieces(order: number[]): number {
  let count = 0;
  for (let i = 0; i < order.length; i += 1) {
    if (order[i] === i) count += 1;
  }
  return count;
}

export function createJigsawPuzzle(
  difficulty: DifficultyTier,
  previousArtId?: JigsawArtId,
): JigsawPuzzle {
  const { cols, rows, totalPieces } = getJigsawDimensions(difficulty);
  const candidates = previousArtId
    ? ART_CATALOG.filter((a) => a.id !== previousArtId)
    : ART_CATALOG;
  const picked = candidates[Math.floor(Math.random() * candidates.length)];

  const order = Array.from({ length: totalPieces }, (_, i) => i);

  // Fisher-Yates shuffle ensuring meaningful scramble (at most 1 piece accidentally in place)
  let attempts = 0;
  do {
    attempts += 1;
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
  } while (countCorrectPieces(order) > Math.max(1, Math.floor(totalPieces * 0.12)) && attempts < 20);

  // Guarantee not solved
  if (countCorrectPieces(order) === totalPieces) {
    [order[0], order[1]] = [order[1], order[0]];
  }

  return {
    artId: picked.id,
    artTitle: picked.title,
    cols,
    rows,
    totalPieces,
    initialOrder: order,
    optimalSwaps: Math.max(1, countMinimumSwaps(order)),
  };
}
