export type CellValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | null;

export type Grid = CellValue[][];

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface CellPosition {
  row: number;
  col: number;
}

export interface Cell {
  value: CellValue;
  isGiven: boolean;
  notes: Set<number>;
  isError: boolean;
  isSelected: boolean;
  isHighlighted: boolean;
}

export type BoardState = Cell[][];

export interface GameState {
  board: BoardState;
  solution: Grid;
  difficulty: Difficulty;
  selectedCell: CellPosition | null;
  isComplete: boolean;
  isPaused: boolean;
  moveHistory: Move[];
  elapsedSeconds: number;
  hintsUsed: number;
}

export interface Move {
  position: CellPosition;
  previousValue: CellValue;
  newValue: CellValue;
  previousNotes: Set<number>;
  newNotes: Set<number>;
}

export type GameAction =
  | { type: 'SELECT_CELL'; position: CellPosition }
  | { type: 'SET_VALUE'; value: CellValue }
  | { type: 'TOGGLE_NOTE'; value: number }
  | { type: 'UNDO' }
  | { type: 'HINT' }
  | { type: 'ERASE' }
  | { type: 'NEW_GAME'; difficulty: Difficulty }
  | { type: 'PAUSE' }
  | { type: 'RESUME' }
  | { type: 'TICK' };
