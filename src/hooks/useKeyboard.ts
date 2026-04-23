import { useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { CellValue } from '../logic/types';

export function useKeyboard(): void {
  const { state, selectCell, setValue, erase, undo } = useGame();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (state.isPaused || state.isComplete) return;

      // Number input
      if (e.key >= '1' && e.key <= '9') {
        setValue(parseInt(e.key) as CellValue);
        return;
      }

      // Delete/Backspace to erase
      if (e.key === 'Delete' || e.key === 'Backspace') {
        erase();
        return;
      }

      // Ctrl+Z to undo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault();
        undo();
        return;
      }

      // Arrow keys to navigate
      if (state.selectedCell && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        const { row, col } = state.selectedCell;
        let newRow = row;
        let newCol = col;

        switch (e.key) {
          case 'ArrowUp': newRow = Math.max(0, row - 1); break;
          case 'ArrowDown': newRow = Math.min(8, row + 1); break;
          case 'ArrowLeft': newCol = Math.max(0, col - 1); break;
          case 'ArrowRight': newCol = Math.min(8, col + 1); break;
        }

        selectCell({ row: newRow, col: newCol });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.isPaused, state.isComplete, state.selectedCell, selectCell, setValue, erase, undo]);
}
