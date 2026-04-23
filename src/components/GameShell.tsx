import React from 'react';
import { useGame } from '../context/GameContext';
import { useKeyboard } from '../hooks/useKeyboard';
import Timer from './Timer';
import Board from './Board';
import GameControls from './GameControls';
import NumberPad from './NumberPad';
import DifficultySelector from './DifficultySelector';
import styles from './GameShell.module.css';

const GameShell: React.FC = () => {
  useKeyboard();
  const { state } = useGame();

  return (
    <div className={styles.gameShell}>
      <DifficultySelector />
      <Timer />
      <Board />
      {!state.isPaused && (
        <>
          <GameControls />
          <NumberPad />
        </>
      )}
      {state.isPaused && (
        <div className={styles.pauseOverlay}>
          <h2>Game Paused</h2>
          <p>Click Resume to continue playing</p>
        </div>
      )}
    </div>
  );
};

export default GameShell;
