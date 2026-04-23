import React from 'react';
import { GameProvider } from './context/GameContext';
import Header from './components/Header';
import Footer from './components/Footer';
import CompletionModal from './components/CompletionModal';
import GameShell from './components/GameShell';

const App: React.FC = () => {
  return (
    <GameProvider>
      <Header />
      <main className="container" style={{ flex: 1, paddingTop: 'var(--nhs-space-3)', paddingBottom: 'var(--nhs-space-3)' }}>
        <GameShell />
      </main>
      <Footer />
      <CompletionModal />
    </GameProvider>
  );
};

export default App;
