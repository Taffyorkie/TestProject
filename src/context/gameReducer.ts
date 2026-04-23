import { GameState, GameAction, BoardState, CellValue, Difficulty } from '../logic/types';
import { generatePuzzle } from '../logic/generator';
import { validateBoard, isBoardComplete } from '../logic/validator';

function createBoardFromGrid(puzzle: CellValue[][], _solution: CellValue[][]): BoardState {
  return puzzle.map((row) =>
    row.map((value) => ({
      value,
      isGiven: value !== null,
      notes: new Set<number>(),
      isError: false,
      isSelected: false,
      isHighlighted: false,
    }))
  );
}

function cloneBoard(board: BoardState): BoardState {
  return board.map(r => r.map(c => ({ ...c, notes: new Set(c.notes) })));
}

function applyValidation(board: BoardState): void {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      board[r]![c]! = { ...board[r]![c]!, isError: false };
    }
  }
  const errorCells = validateBoard(board);
  errorCells.forEach(({ row: r, col: c }) => {
    board[r]![c]! = { ...board[r]![c]!, isError: true };
  });
}

export function createInitialState(difficulty: Difficulty): GameState {
  const { puzzle, solution } = generatePuzzle(difficulty);
  return {
    board: createBoardFromGrid(puzzle, solution),
    solution,
    difficulty,
    selectedCell: null,
    isComplete: false,
    isPaused: false,
    moveHistory: [],
    elapsedSeconds: 0,
    hintsUsed: 0,
  };
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SELECT_CELL': {
      return { ...state, selectedCell: action.position };
    }

    case 'SET_VALUE': {
      if (!state.selectedCell) return state;
      const { row, col } = state.selectedCell;
      const cell = state.board[row]![col]!;
      if (cell.isGiven) return state;

      const newBoard = cloneBoard(state.board);
      const previousValue = newBoard[row]![col]!.value;
      const previousNotes = new Set(newBoard[row]![col]!.notes);

      newBoard[row]![col]! = {
        ...newBoard[row]![col]!,
        value: action.value,
        notes: new Set<number>(),
      };

      applyValidation(newBoard);
      const isComplete = isBoardComplete(newBoard);

      return {
        ...state,
        board: newBoard,
        isComplete,
        moveHistory: [
          ...state.moveHistory,
          {
            position: { row, col },
            previousValue,
            newValue: action.value,
            previousNotes,
            newNotes: new Set<number>(),
          },
        ],
      };
    }

    case 'TOGGLE_NOTE': {
      if (!state.selectedCell) return state;
      const { row, col } = state.selectedCell;
      const cell = state.board[row]![col]!;
      if (cell.isGiven || cell.value !== null) return state;

      const newBoard = cloneBoard(state.board);
      const newNotes = new Set(newBoard[row]![col]!.notes);
      if (newNotes.has(action.value)) {
        newNotes.delete(action.value);
      } else {
        newNotes.add(action.value);
      }
      newBoard[row]![col]! = { ...newBoard[row]![col]!, notes: newNotes };

      return { ...state, board: newBoard };
    }

    case 'ERASE': {
      if (!state.selectedCell) return state;
      const { row, col } = state.selectedCell;
      const cell = state.board[row]![col]!;
      if (cell.isGiven) return state;

      const newBoard = cloneBoard(state.board);
      newBoard[row]![col]! = {
        ...newBoard[row]![col]!,
        value: null,
        notes: new Set<number>(),
      };

      applyValidation(newBoard);

      return { ...state, board: newBoard, isComplete: false };
    }

    case 'UNDO': {
      if (state.moveHistory.length === 0) return state;
      const lastMove = state.moveHistory[state.moveHistory.length - 1]!;
      const { row, col } = lastMove.position;

      const newBoard = cloneBoard(state.board);
      newBoard[row]![col]! = {
        ...newBoard[row]![col]!,
        value: lastMove.previousValue,
        notes: new Set(lastMove.previousNotes),
      };

      applyValidation(newBoard);

      return {
        ...state,
        board: newBoard,
        moveHistory: state.moveHistory.slice(0, -1),
        isComplete: false,
      };
    }

    case 'HINT': {
      if (!state.selectedCell) return state;
      const { row, col } = state.selectedCell;
      const cell = state.board[row]![col]!;
      if (cell.isGiven) return state;

      const correctValue = state.solution[row]![col]!;
      const newBoard = cloneBoard(state.board);
      newBoard[row]![col]! = {
        ...newBoard[row]![col]!,
        value: correctValue,
        notes: new Set<number>(),
        isGiven: true, // Lock the hint cell
      };

      applyValidation(newBoard);

      return {
        ...state,
        board: newBoard,
        hintsUsed: state.hintsUsed + 1,
        isComplete: isBoardComplete(newBoard),
      };
    }

    case 'NEW_GAME': {
      return createInitialState(action.difficulty);
    }

    case 'PAUSE': {
      return { ...state, isPaused: true };
    }

    case 'RESUME': {
      return { ...state, isPaused: false };
    }

    case 'TICK': {
      if (state.isPaused || state.isComplete) return state;
      return { ...state, elapsedSeconds: state.elapsedSeconds + 1 };
    }

    default:
      return state;
  }
}
