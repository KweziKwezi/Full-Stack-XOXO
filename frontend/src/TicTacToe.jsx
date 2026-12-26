import { useState } from 'react';

const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], 
  [0, 3, 6], [1, 4, 7], [2, 5, 8], 
  [0, 4, 8], [2, 4, 6],            
];

function calculateWinner(board) {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a]; 
    }
  }
  return null;
}

function TicTacToe({ player, onChangePlayer }) {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [wins, setWins] = useState(player.wins || 0);
  const [winSaved, setWinSaved] = useState(false);

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((cell) => cell !== null);

  const recordWinInBackend = async () => {
    try {
      const baseUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${baseUrl}/updatewin`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: player.name }),
      });

      if (response.ok) {
        const updatedPlayer = await response.json();
        setWins(updatedPlayer.wins);
      }
    } catch (err) {
      console.error('Failed to update win count:', err);
    }
  };

  const handleClick = (index) => {
    
    if (board[index] || winner) return;

    const nextBoard = [...board];
    nextBoard[index] = isXNext ? 'X' : 'O';
    setBoard(nextBoard);
    setIsXNext(!isXNext);

    
    const newWinner = calculateWinner(nextBoard);
    if (newWinner === 'X' && !winSaved) {
      setWinSaved(true);
      recordWinInBackend();
    }
  };

  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinSaved(false);
  };

  return (
    <section className="flex flex-col items-center px-4 py-6">
      {/* Player Info & Win Counter Pill */}
      <div className="w-full max-w-sm flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm mb-5">
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
            Player (X)
          </p>
          <p className="text-base font-bold text-slate-900">{player.name}</p>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
            Total Wins
          </p>
          <p className="text-lg font-extrabold text-indigo-600">{wins}</p>
        </div>
      </div>

      {/* Turn / Winner Status Banner */}
      <div className="mb-4 text-center">
        {winner ? (
          <p className="text-lg font-bold text-emerald-600">
            {winner === 'X' ? `${player.name} (X) Wins!` : 'Player O Wins!'}
          </p>
        ) : isDraw ? (
          <p className="text-lg font-bold text-amber-600">It's a Draw!</p>
        ) : (
          <p className="text-base font-semibold text-slate-600">
            Next Turn:{' '}
            <span className="font-bold text-indigo-600">
              {isXNext ? `${player.name} (X)` : 'Player O'}
            </span>
          </p>
        )}
      </div>

      {/* 3x3 Tailwind Grid Board */}
      <div className="grid grid-cols-3 gap-2.5 bg-slate-200 p-2.5 rounded-2xl shadow-inner mb-6">
        {board.map((value, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            className={`h-24 w-24 rounded-xl bg-white text-4xl font-extrabold shadow-sm transition hover:bg-slate-50 flex items-center justify-center ${
              value === 'X' ? 'text-indigo-600' : 'text-rose-500'
            }`}
          >
            {value}
          </button>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={handleReset}
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition"
        >
          Play Again
        </button>
        <button
          onClick={onChangePlayer}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
        >
          Switch Player
        </button>
      </div>
    </section>
  );
}

export default TicTacToe;
