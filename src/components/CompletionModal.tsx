import React from 'react';
import { useGame } from '../context/GameContext';
import { formatTime } from '../hooks/useTimer';
import styles from './CompletionModal.module.css';

const CompletionModal: React.FC = () => {
  const { state, newGame } = useGame();

  if (!state.isComplete) return null;

  return (
    <div className={styles.overlay} role="dialog" aria-label="Puzzle completed">
      <div className={styles.modal}>
        <div className={styles.emoji}>🎉</div>
        <h2 className={styles.title}>Puzzle Complete!</h2>
        <p>Well done! You solved the {state.difficulty} puzzle.</p>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statValue}>{formatTime(state.elapsedSeconds)}</span>
            <span className={styles.statLabel}>Time</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{state.moveHistory.length}</span>
            <span className={styles.statLabel}>Moves</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{state.hintsUsed}</span>
            <span className={styles.statLabel}>Hints</span>
          </div>
        </div>
        <button
          className={styles.playAgainButton}
          onClick={() => newGame(state.difficulty)}
        >
          Play Again
        </button>
      </div>
    </div>
  );
};

export default CompletionModal;
