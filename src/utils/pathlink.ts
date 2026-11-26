import type { DifficultyTier } from '../types/brainspark';

export type Dir = 'N' | 'E' | 'S' | 'W';
export type PathTileKind = 'straight' | 'corner' | 'bridge';

export interface PathLinkTile {
  row: number;
  col: number;
  kind: PathTileKind;
  /** Clockwise 90-degree steps: 0, 1, 2, 3 */
  rotation: number;
  solutionRotation: number;
  onSolutionPath: boolean;
}

export interface PathLinkPuzzle {
  cols: number;
  rows: number;
  totalPieces: number;
  tiles: PathLinkTile[];
  optimalTaps: number;
}

export interface FlowSegment {
  row: number;
  col: number;
  enterDir: Dir;
  exitDir: Dir;
}

export interface FlowResult {
  solved: boolean;
  /** Map from "r-c" to list of energized orientations ('H' | 'V' | 'ALL') */
  energizedMap: Map<string, Set<'H' | 'V' | 'ALL'>>;
  segments: FlowSegment[];
}

const OPPOSITE: Record<Dir, Dir> = {
  N: 'S',
  S: 'N',
  E: 'W',
  W: 'E',
};

const DELTA: Record<Dir, { dr: number; dc: number }> = {
  N: { dr: -1, dc: 0 },
  S: { dr: 1, dc: 0 },
  E: { dr: 0, dc: 1 },
  W: { dr: 0, dc: -1 },
};

const ALL_DIRS: Dir[] = ['N', 'E', 'S', 'W'];

export function getPathLinkDimensions(difficulty: DifficultyTier): {
  cols: number;
  rows: number;
  totalPieces: number;
} {
  if (difficulty === 'warmup') return { cols: 4, rows: 2, totalPieces: 8 };
  if (difficulty === 'standard') return { cols: 4, rows: 4, totalPieces: 16 };
  return { cols: 4, rows: 6, totalPieces: 24 };
}

/**
 * Given a tile kind, its current rotation, and the side the flow enters from,
 * returns the side the flow exits through (or null if blocked).
 */
export function getExitDirection(
  kind: PathTileKind,
  rotation: number,
  enterDir: Dir,
): Dir | null {
  const rot = ((rotation % 4) + 4) % 4;
  if (kind === 'straight') {
    if (rot % 2 === 0) {
      if (enterDir === 'N') return 'S';
      if (enterDir === 'S') return 'N';
      return null;
    }
    if (enterDir === 'E') return 'W';
    if (enterDir === 'W') return 'E';
    return null;
  }

  if (kind === 'bridge') {
    // Overpass connects N<->S and E<->W independently
    return OPPOSITE[enterDir];
  }

  // corner: rot 0 -> N-E, rot 1 -> E-S, rot 2 -> S-W, rot 3 -> W-N
  const pairs: [Dir, Dir][] = [
    ['N', 'E'],
    ['E', 'S'],
    ['S', 'W'],
    ['W', 'N'],
  ];
  const [a, b] = pairs[rot];
  if (enterDir === a) return b;
  if (enterDir === b) return a;
  return null;
}

function tileSpecFromDirs(inDir: Dir, outDir: Dir): { kind: PathTileKind; rot: number } {
  if (OPPOSITE[inDir] === outDir) {
    return {
      kind: 'straight',
      rot: inDir === 'N' || inDir === 'S' ? 0 : 1,
    };
  }
  const pair = new Set<Dir>([inDir, outDir]);
  if (pair.has('N') && pair.has('E')) return { kind: 'corner', rot: 0 };
  if (pair.has('E') && pair.has('S')) return { kind: 'corner', rot: 1 };
  if (pair.has('S') && pair.has('W')) return { kind: 'corner', rot: 2 };
  return { kind: 'corner', rot: 3 };
}

export function tracePathLinkFlow(
  tiles: PathLinkTile[],
  cols: number,
  rows: number,
): FlowResult {
  const energizedMap = new Map<string, Set<'H' | 'V' | 'ALL'>>();
  const segments: FlowSegment[] = [];
  const visitedStates = new Set<string>();

  let r = 0;
  let c = 0;
  let enterDir: Dir = 'N';
  let solved = false;

  while (r >= 0 && r < rows && c >= 0 && c < cols) {
    const stateKey = `${r}-${c}-${enterDir}`;
    if (visitedStates.has(stateKey)) break;
    visitedStates.add(stateKey);

    const tile = tiles[r * cols + c];
    const exitDir = getExitDirection(tile.kind, tile.rotation, enterDir);
    if (!exitDir) break;

    const cellKey = `${r}-${c}`;
    if (!energizedMap.has(cellKey)) energizedMap.set(cellKey, new Set());
    if (tile.kind === 'bridge') {
      energizedMap
        .get(cellKey)!
        .add(enterDir === 'N' || enterDir === 'S' ? 'V' : 'H');
    } else {
      energizedMap.get(cellKey)!.add('ALL');
    }

    segments.push({ row: r, col: c, enterDir, exitDir });

    if (r === rows - 1 && c === cols - 1 && exitDir === 'S') {
      solved = true;
      break;
    }

    r += DELTA[exitDir].dr;
    c += DELTA[exitDir].dc;
    enterDir = OPPOSITE[exitDir];
  }

  return { solved, energizedMap, segments };
}

function shuffledDirs(): Dir[] {
  const arr: Dir[] = [...ALL_DIRS];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Generates a winding path from (0,0) to (rows-1, cols-1), optionally allowing
 * up to 1 orthogonal overpass bridge on 16/24-piece grids just like classic track puzzles.
 */
function buildWindingPath(cols: number, rows: number): FlowSegment[] {
  const targetMinLen =
    rows === 2 ? 6 : rows === 4 ? 11 : 16;
  const maxBridges = rows >= 4 ? 1 : 0;

  let bestPath: FlowSegment[] | null = null;

  for (let attempt = 0; attempt < 40; attempt += 1) {
    // Track usage per cell: 'NONE' | 'V' (N-S straight) | 'H' (E-W straight) | 'FULL'
    const usage: ('NONE' | 'V' | 'H' | 'FULL')[][] = Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => 'NONE'),
    );
    const path: FlowSegment[] = [];
    let stepsSearched = 0;

    const dfs = (r: number, c: number, enterDir: Dir, bridgesUsed: number): boolean => {
      stepsSearched += 1;
      if (stepsSearched > 600) return false;

      // Reached goal tile (rows-1, cols-1)
      if (r === rows - 1 && c === cols - 1) {
        if (usage[r][c] === 'NONE' && path.length + 1 >= targetMinLen) {
          path.push({ row: r, col: c, enterDir, exitDir: 'S' });
          return true;
        }
        return false;
      }

      const prevUsage = usage[r][c];
      const candidates = shuffledDirs().filter((d) => d !== enterDir);

      // If crossing an existing straight tile orthogonally, we MUST go straight through
      if (prevUsage === 'V' || prevUsage === 'H') {
        const forcedExit = OPPOSITE[enterDir];
        const canCross =
          (prevUsage === 'V' && (enterDir === 'E' || enterDir === 'W')) ||
          (prevUsage === 'H' && (enterDir === 'N' || enterDir === 'S'));
        if (!canCross || bridgesUsed >= maxBridges) return false;

        const nr = r + DELTA[forcedExit].dr;
        const nc = c + DELTA[forcedExit].dc;
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) return false;

        usage[r][c] = 'FULL';
        path.push({ row: r, col: c, enterDir, exitDir: forcedExit });
        if (dfs(nr, nc, OPPOSITE[forcedExit], bridgesUsed + 1)) return true;
        path.pop();
        usage[r][c] = prevUsage;
        return false;
      }

      for (const exitDir of candidates) {
        const nr = r + DELTA[exitDir].dr;
        const nc = c + DELTA[exitDir].dc;
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;

        const isStraight = OPPOSITE[enterDir] === exitDir;
        const nextCellUsage = usage[nr][nc];
        const nextEnter = OPPOSITE[exitDir];

        if (nextCellUsage === 'FULL') continue;
        if (nextCellUsage === 'V' && (nextEnter === 'N' || nextEnter === 'S')) continue;
        if (nextCellUsage === 'H' && (nextEnter === 'E' || nextEnter === 'W')) continue;
        if ((nextCellUsage === 'V' || nextCellUsage === 'H') && bridgesUsed >= maxBridges) {
          continue;
        }

        usage[r][c] = isStraight
          ? enterDir === 'N' || enterDir === 'S'
            ? 'V'
            : 'H'
          : 'FULL';

        path.push({ row: r, col: c, enterDir, exitDir });
        if (dfs(nr, nc, nextEnter, bridgesUsed)) return true;
        path.pop();
        usage[r][c] = prevUsage;
      }

      return false;
    };

    if (dfs(0, 0, 'N', 0)) {
      if (!bestPath || path.length > bestPath.length) {
        bestPath = [...path];
        if (bestPath.length >= targetMinLen + 2) break;
      }
    }
  }

  if (bestPath) return bestPath;

  // Guaranteed deterministic snake fallback from (0,0) to (rows-1, cols-1)
  const fallback: FlowSegment[] = [];
  let r = 0;
  let c = 0;
  let enter: Dir = 'N';
  for (let row = 0; row < rows; row += 1) {
    const goingRight = row % 2 === 0;
    const startCol = goingRight ? 0 : cols - 1;
    const endCol = goingRight ? cols - 1 : 0;
    const step = goingRight ? 1 : -1;
    for (let col = startCol; goingRight ? col <= endCol : col >= endCol; col += step) {
      r = row;
      c = col;
      let exitDir: Dir;
      if (col !== endCol) {
        exitDir = goingRight ? 'E' : 'W';
      } else if (row < rows - 1) {
        exitDir = 'S';
      } else {
        exitDir = 'S';
      }
      fallback.push({ row: r, col: c, enterDir: enter, exitDir });
      enter = OPPOSITE[exitDir];
    }
  }
  // If rows is even, snake ends at (rows-1, 0); route right along bottom row if needed
  const last = fallback[fallback.length - 1];
  if (last.col !== cols - 1) {
    // Simple L-snake for even rows: zig-zag columns instead
    const evenFallback: FlowSegment[] = [];
    let eDir: Dir = 'N';
    for (let col = 0; col < cols; col += 1) {
      const goingDown = col % 2 === 0;
      const startRow = goingDown ? 0 : rows - 1;
      const endRow = goingDown ? rows - 1 : 0;
      const step = goingDown ? 1 : -1;
      for (let row = startRow; goingDown ? row <= endRow : row >= endRow; row += step) {
        let outDir: Dir;
        if (row !== endRow) {
          outDir = goingDown ? 'S' : 'N';
        } else if (col < cols - 1) {
          outDir = 'E';
        } else {
          outDir = 'S';
        }
        evenFallback.push({ row, col, enterDir: eDir, exitDir: outDir });
        eDir = OPPOSITE[outDir];
      }
    }
    return evenFallback;
  }

  return fallback;
}

export function createPathLinkPuzzle(difficulty: DifficultyTier): PathLinkPuzzle {
  const { cols, rows, totalPieces } = getPathLinkDimensions(difficulty);
  const solutionPath = buildWindingPath(cols, rows);

  // Build tiles from solution segments
  const tileMap = new Map<string, { kind: PathTileKind; rot: number }>();
  for (const seg of solutionPath) {
    const key = `${seg.row}-${seg.col}`;
    if (tileMap.has(key)) {
      tileMap.set(key, { kind: 'bridge', rot: 0 });
    } else {
      tileMap.set(key, tileSpecFromDirs(seg.enterDir, seg.exitDir));
    }
  }

  const tiles: PathLinkTile[] = [];
  let optimalTaps = 0;

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const key = `${r}-${c}`;
      const spec = tileMap.get(key);
      if (spec) {
        let scrambled = spec.rot;
        if (spec.kind === 'straight') {
          // Rotate 90° with 75% probability so player has clear work to do
          if (Math.random() < 0.75) {
            scrambled = (spec.rot + 1) % 4;
            optimalTaps += 1;
          }
        } else if (spec.kind === 'corner') {
          const offset = Math.random() < 0.8 ? 1 + Math.floor(Math.random() * 3) : 0;
          scrambled = (spec.rot + offset) % 4;
          if (offset > 0) optimalTaps += (4 - offset) % 4;
        } else {
          // Bridge connects both axes; random visual orientation 0 or 1
          scrambled = Math.floor(Math.random() * 2);
        }

        tiles.push({
          row: r,
          col: c,
          kind: spec.kind,
          rotation: scrambled,
          solutionRotation: spec.rot,
          onSolutionPath: true,
        });
      } else {
        // Decoy filler tile
        const decoyKind: PathTileKind = Math.random() < 0.42 ? 'straight' : 'corner';
        const decoyRot = Math.floor(Math.random() * 4);
        tiles.push({
          row: r,
          col: c,
          kind: decoyKind,
          rotation: decoyRot,
          solutionRotation: decoyRot,
          onSolutionPath: false,
        });
      }
    }
  }

  // Ensure puzzle is NOT accidentally already solved
  if (tracePathLinkFlow(tiles, cols, rows).solved) {
    const firstRotatable = tiles.find(
      (t) => t.onSolutionPath && t.kind !== 'bridge',
    );
    if (firstRotatable) {
      firstRotatable.rotation = (firstRotatable.rotation + 1) % 4;
      optimalTaps = Math.max(1, optimalTaps + 1);
    }
  }

  return {
    cols,
    rows,
    totalPieces,
    tiles,
    optimalTaps: Math.max(2, optimalTaps),
  };
}
