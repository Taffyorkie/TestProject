import React from 'react';
import styles from './Header.module.css';

const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <div className={styles.logo}>
          <span className={styles.nhsBadge}>NHS</span>
          <div>
            <h1 className={styles.title}>Sudoku</h1>
          </div>
        </div>
        <span className={styles.subtitle}>Brain Training Puzzle</span>
      </div>
    </header>
  );
};

export default Header;
