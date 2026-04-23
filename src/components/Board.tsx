import React from 'react';
import { useGame } from '../context/GameContext';
import CellComponent from './Cell';
import styles from './Board.module.css';

const Board: React.FC = () => {
  const { state, selectCell } = useGame();
  const { board, selectedCell, isPaused } = state;

  // Determine which cells should be highlighted (same row, col, or box as selected)
  const isHighlighted = (row: number, col: number): boolean => {
    if (!selectedCell) return false;
    const { row: sr, col: sc } = selectedCell;
    if (row === sr && col === sc) return false; // Selected cell handled separately
    
    // Same row or column
    if (row === sr || col === sc) return true;
    
    // Same 3x3 box
    const boxRow = Math.floor(sr / 3) * 3;
    const boxCol = Math.floor(sc / 3) * 3;
    if (row >= boxRow && row < boxRow + 3 && col >= boxCol && col < boxCol + 3) return true;
    
    // Same value highlighting
    if (selectedCell && board[sr]![sc]!.value !== null && board[row]![col]!.value === board[sr]![sc]!.value) {
      return true;
    }
    
    return false;
  };

  return (
    <div className={styles.boardWrapper}>
      <div className={`${styles.board} ${isPaused ? styles.paused : ''}`} role="grid" aria-label="Sudoku board">
        {board.flatMap((row, r) =>
          row.map((cell, c) => (
            <CellComponent
              key={`${r}-${c}`}
              cell={cell}
              row={r}
              col={c}
              isSelected={selectedCell?.row === r && selectedCell?.col === c}
              isHighlighted={isHighlighted(r, c)}
              onClick={() => selectCell({ row: r, col: c })}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Board;
