import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { GameState, GameAction, Difficulty, CellPosition, CellValue } from '../logic/types';
import { gameReducer, createInitialState } from './gameReducer';

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  selectCell: (position: CellPosition) => void;
  setValue: (value: CellValue) => void;
  toggleNote: (value: number) => void;
  erase: () => void;
  undo: () => void;
  hint: () => void;
  newGame: (difficulty: Difficulty) => void;
  pause: () => void;
  resume: () => void;
}

const GameContext = createContext<GameContextType | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, 'easy' as Difficulty, createInitialState);

  const selectCell = useCallback((position: CellPosition) => {
    dispatch({ type: 'SELECT_CELL', position });
  }, []);

  const setValue = useCallback((value: CellValue) => {
    dispatch({ type: 'SET_VALUE', value });
  }, []);

  const toggleNote = useCallback((value: number) => {
    dispatch({ type: 'TOGGLE_NOTE', value });
  }, []);

  const erase = useCallback(() => dispatch({ type: 'ERASE' }), []);
  const undo = useCallback(() => dispatch({ type: 'UNDO' }), []);
  const hint = useCallback(() => dispatch({ type: 'HINT' }), []);
  const newGame = useCallback((difficulty: Difficulty) => {
    dispatch({ type: 'NEW_GAME', difficulty });
  }, []);
  const pause = useCallback(() => dispatch({ type: 'PAUSE' }), []);
  const resume = useCallback(() => dispatch({ type: 'RESUME' }), []);

  return (
    <GameContext.Provider
      value={{ state, dispatch, selectCell, setValue, toggleNote, erase, undo, hint, newGame, pause, resume }}
    >
      {children}
    </GameContext.Provider>
  );
};

export function useGame(): GameContextType {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within a GameProvider');
  return context;
}
