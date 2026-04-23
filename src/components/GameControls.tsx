import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import styles from './GameControls.module.css';

const GameControls: React.FC = () => {
  const { undo, erase, hint } = useGame();
  const [noteMode, setNoteMode] = useState(false);

  return (
    <div className={styles.controls}>
      <button className={styles.controlButton} onClick={undo} aria-label="Undo last move">
        <span className={styles.icon}>↩</span>
        Undo
      </button>
      <button className={styles.controlButton} onClick={erase} aria-label="Erase selected cell">
        <span className={styles.icon}>✕</span>
        Erase
      </button>
      <button
        className={`${styles.controlButton} ${noteMode ? styles.active : ''}`}
        onClick={() => setNoteMode(!noteMode)}
        aria-label={`Notes mode ${noteMode ? 'on' : 'off'}`}
        aria-pressed={noteMode}
      >
        <span className={styles.icon}>✎</span>
        Notes
      </button>
      <button className={styles.controlButton} onClick={hint} aria-label="Get a hint">
        <span className={styles.icon}>💡</span>
        Hint
      </button>
    </div>
  );
};

export default GameControls;
