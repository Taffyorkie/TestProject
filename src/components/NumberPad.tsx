import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { CellValue } from '../logic/types';
import styles from './NumberPad.module.css';

const NumberPad: React.FC = () => {
  const { setValue, toggleNote } = useGame();
  const [noteMode] = useState(false);

  const handleNumberClick = (num: number) => {
    if (noteMode) {
      toggleNote(num);
    } else {
      setValue(num as CellValue);
    }
  };

  return (
    <div>
      <div className={`${styles.numberPad} ${noteMode ? styles.noteMode : ''}`}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
          <button
            key={num}
            className={styles.numberButton}
            onClick={() => handleNumberClick(num)}
            aria-label={`${noteMode ? 'Toggle note' : 'Set value'} ${num}`}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
};

export default NumberPad;
