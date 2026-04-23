import { CellValue, Grid } from './types';

export function isValidPlacement(grid: Grid, row: number, col: number, num: number): boolean {
  // Check row
  for (let c = 0; c < 9; c++) {
    if (grid[row]![c] === num) return false;
  }
  
  // Check column
  for (let r = 0; r < 9; r++) {
    if (grid[r]![col] === num) return false;
  }
  
  // Check 3x3 box
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if (grid[r]![c] === num) return false;
    }
  }
  
  return true;
}

export function solve(grid: Grid): boolean {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (grid[row]![col] === null) {
        // Try numbers 1-9 in random order for variety
        const numbers = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        for (const num of numbers) {
          if (isValidPlacement(grid, row, col, num)) {
            grid[row]![col] = num as CellValue;
            if (solve(grid)) return true;
            grid[row]![col] = null;
          }
        }
        return false;
      }
    }
  }
  return true;
}

export function countSolutions(grid: Grid, limit: number = 2): number {
  let count = 0;
  
  function backtrack(): boolean {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (grid[row]![col] === null) {
          for (let num = 1; num <= 9; num++) {
            if (isValidPlacement(grid, row, col, num)) {
              grid[row]![col] = num as CellValue;
              if (backtrack()) return true;
              grid[row]![col] = null;
            }
          }
          return false;
        }
      }
    }
    count++;
    return count >= limit;
  }
  
  backtrack();
  return count;
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = shuffled[i]!;
    shuffled[i] = shuffled[j]!;
    shuffled[j] = temp;
  }
  return shuffled;
}
