import React from 'react';
import { useGame } from '../context/GameContext';
import { useTimer, formatTime } from '../hooks/useTimer';
import styles from './Timer.module.css';

const Timer: React.FC = () => {
  useTimer();
  const { state, pause, resume } = useGame();

  const difficultyClass = styles[state.difficulty] || '';

  return (
    <div className={styles.timerBar}>
      <span className={`${styles.difficultyBadge} ${difficultyClass}`}>
        {state.difficulty}
      </span>
      <span className={styles.timer}>{formatTime(state.elapsedSeconds)}</span>
      <button
        className={styles.pauseButton}
        onClick={state.isPaused ? resume : pause}
        aria-label={state.isPaused ? 'Resume game' : 'Pause game'}
      >
        {state.isPaused ? '▶ Resume' : '⏸ Pause'}
      </button>
    </div>
  );
};

export default Timer;
