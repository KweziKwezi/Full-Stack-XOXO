import { useState } from 'react';
import Header from './Header.jsx';
import MidSection from './MidSection.jsx';
import TicTacToe from './TicTacToe.jsx';
import Leaderboard from './Leaderboard.jsx';
import './styles.css';

function App() {
  const [currentPlayer, setCurrentPlayer] = useState(null);
  const [refreshCount, setRefreshCount] = useState(0);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {!currentPlayer ? (
        <MidSection
          onGameStart={(playerData) => {
            setCurrentPlayer(playerData);
            setRefreshCount((c) => c + 1);
          }}
        />
      ) : (
        <TicTacToe
          player={currentPlayer}
          onChangePlayer={() => setCurrentPlayer(null)}
          onWinSaved={() => setRefreshCount((c) => c + 1)}
        />
      )}

      <Leaderboard refreshTrigger={refreshCount} />
    </div>
  );
}

export default App;
