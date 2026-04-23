import React from 'react';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <p className={styles.footerText}>
          NHS Sudoku — Keep your mind active
        </p>
        <div className={styles.footerLinks}>
          <a href="#" className={styles.footerLink}>Accessibility</a>
          <a href="#" className={styles.footerLink}>Privacy</a>
          <a href="#" className={styles.footerLink}>Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
