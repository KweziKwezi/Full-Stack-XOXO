import { useState, useEffect } from 'react';

function Leaderboard({ refreshTrigger }) {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const baseUrl = import.meta.env.VITE_API_URL;
        const response = await fetch(`${baseUrl}/leaderboard`);
        if (response.ok) {
          const data = await response.json();
          setPlayers(data);
        }
      } catch (err) {
        console.error('Failed to load leaderboard:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [refreshTrigger]); 

  return (
    <section className="w-full max-w-sm mx-auto px-4 pb-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-900">Leaderboard</h2>
          <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
            Live Database
          </span>
        </div>

        {loading ? (
          <p className="text-sm text-slate-400 text-center py-4">Loading scores...</p>
        ) : players.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-4">No games recorded yet.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {players.map((p, index) => (
              <li key={p.id} className="py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <span className="font-semibold text-slate-800">{p.name}</span>
                </div>
                <span className="text-sm font-bold text-indigo-600">
                  {p.wins} {p.wins === 1 ? 'win' : 'wins'}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default Leaderboard;
