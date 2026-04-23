import React from 'react';
import { useGame } from '../context/GameContext';
import { Difficulty } from '../logic/types';
import styles from './DifficultySelector.module.css';

const DifficultySelector: React.FC = () => {
  const { newGame } = useGame();

  const difficulties: Difficulty[] = ['easy', 'medium', 'hard'];

  return (
    <div className={styles.selector}>
      {difficulties.map(diff => (
        <button
          key={diff}
          className={`${styles.difficultyButton} ${styles[diff]}`}
          onClick={() => newGame(diff)}
          aria-label={`New ${diff} game`}
        >
          New {diff.charAt(0).toUpperCase() + diff.slice(1)}
        </button>
      ))}
    </div>
  );
};

export default DifficultySelector;
