import React from 'react';
import { Cell as CellType } from '../logic/types';
import styles from './Cell.module.css';

interface CellProps {
  cell: CellType;
  row: number;
  col: number;
  isSelected: boolean;
  isHighlighted: boolean;
  onClick: () => void;
}

const Cell: React.FC<CellProps> = ({ cell, row, col, isSelected, isHighlighted, onClick }) => {
  const classNames = [
    styles.cell,
    cell.isGiven ? styles.given : '',
    isSelected ? styles.selected : '',
    isHighlighted && !isSelected ? styles.highlighted : '',
    cell.isError ? styles.error : '',
  ].filter(Boolean).join(' ');

  return (
    <div
      className={classNames}
      onClick={onClick}
      role="gridcell"
      aria-label={`Row ${row + 1}, Column ${col + 1}${cell.value ? `, value ${cell.value}` : ', empty'}`}
      tabIndex={-1}
    >
      {cell.value !== null ? (
        cell.value
      ) : cell.notes.size > 0 ? (
        <div className={styles.notes}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
            <span key={n} className={styles.note}>
              {cell.notes.has(n) ? n : ''}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default React.memo(Cell);
