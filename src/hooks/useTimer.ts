import { useEffect } from 'react';
import { useGame } from '../context/GameContext';

export function useTimer(): void {
  const { state, dispatch } = useGame();

  useEffect(() => {
    if (state.isPaused || state.isComplete) return;

    const interval = setInterval(() => {
      dispatch({ type: 'TICK' });
    }, 1000);

    return () => clearInterval(interval);
  }, [state.isPaused, state.isComplete, dispatch]);
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
