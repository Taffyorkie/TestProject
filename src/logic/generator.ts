import { CellValue, Difficulty, Grid } from './types';
import { solve, countSolutions } from './solver';

const DIFFICULTY_RANGES: Record<Difficulty, [number, number]> = {
  easy: [38, 45],
  medium: [30, 37],
  hard: [22, 29],
};

function createEmptyGrid(): Grid {
  return Array.from({ length: 9 }, () => Array(9).fill(null) as CellValue[]);
}

function cloneGrid(grid: Grid): Grid {
  return grid.map(row => [...row]);
}

function generateCompleteGrid(): Grid {
  const grid = createEmptyGrid();
  solve(grid);
  return grid;
}

export function generatePuzzle(difficulty: Difficulty): { puzzle: Grid; solution: Grid } {
  const solution = generateCompleteGrid();
  const puzzle = cloneGrid(solution);
  
  const [minGiven, maxGiven] = DIFFICULTY_RANGES[difficulty];
  const targetGiven = Math.floor(Math.random() * (maxGiven - minGiven + 1)) + minGiven;
  const cellsToRemove = 81 - targetGiven;
  
  // Create a list of all cell positions and shuffle them
  const positions: [number, number][] = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      positions.push([r, c]);
    }
  }
  shufflePositions(positions);
  
  let removed = 0;
  for (const [row, col] of positions) {
    if (removed >= cellsToRemove) break;
    
    const backup = puzzle[row]![col]!;
    puzzle[row]![col] = null;
    
    // Check that the puzzle still has a unique solution
    const testGrid = cloneGrid(puzzle);
    if (countSolutions(testGrid, 2) !== 1) {
      puzzle[row]![col] = backup; // Restore - removing this cell creates ambiguity
    } else {
      removed++;
    }
  }
  
  return { puzzle, solution };
}

function shufflePositions(positions: [number, number][]): void {
  for (let i = positions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = positions[i]!;
    positions[i] = positions[j]!;
    positions[j] = temp;
  }
}
