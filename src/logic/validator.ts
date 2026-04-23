import { BoardState, CellPosition } from './types';

export interface ConflictResult {
  hasConflict: boolean;
  conflictingCells: CellPosition[];
}

export function findConflicts(board: BoardState, position: CellPosition): ConflictResult {
  const { row, col } = position;
  const cell = board[row]![col]!;
  const conflictingCells: CellPosition[] = [];
  
  if (cell.value === null) {
    return { hasConflict: false, conflictingCells: [] };
  }
  
  // Check row
  for (let c = 0; c < 9; c++) {
    if (c !== col && board[row]![c]!.value === cell.value) {
      conflictingCells.push({ row, col: c });
    }
  }
  
  // Check column
  for (let r = 0; r < 9; r++) {
    if (r !== row && board[r]![col]!.value === cell.value) {
      conflictingCells.push({ row: r, col });
    }
  }
  
  // Check 3x3 box
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if ((r !== row || c !== col) && board[r]![c]!.value === cell.value) {
        // Avoid duplicates (might already be added from row/col check)
        if (!conflictingCells.some(p => p.row === r && p.col === c)) {
          conflictingCells.push({ row: r, col: c });
        }
      }
    }
  }
  
  return {
    hasConflict: conflictingCells.length > 0,
    conflictingCells,
  };
}

export function validateBoard(board: BoardState): CellPosition[] {
  const errorCells: Set<string> = new Set();
  
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row]![col]!.value !== null) {
        const { conflictingCells } = findConflicts(board, { row, col });
        if (conflictingCells.length > 0) {
          errorCells.add(`${row},${col}`);
          conflictingCells.forEach(p => errorCells.add(`${p.row},${p.col}`));
        }
      }
    }
  }
  
  return Array.from(errorCells).map(key => {
    const [row, col] = key.split(',').map(Number);
    return { row: row!, col: col! };
  });
}

export function isBoardComplete(board: BoardState): boolean {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row]![col]!.value === null) return false;
    }
  }
  // Also check no errors
  return validateBoard(board).length === 0;
}
