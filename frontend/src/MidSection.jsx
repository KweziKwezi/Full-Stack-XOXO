import { useState } from 'react';

function MidSection({ onGameStart }) {
  const [name, setname] = useState('');
  const [loading, setloading] = useState(false);
  


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setloading(true);

    try {
      const baseUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${baseUrl}/recordgame`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim() }),
      });

      if (!response.ok) throw new Error('Failed to register player');
      const playerData = await response.json();

      if (onGameStart) onGameStart(playerData);
    } catch (err) {
      console.error(err);
    } finally {
      setloading(false);
    }
  };

  return (
    <section className="flex justify-center items-center px-4 py-6">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="playerName"
              className="block text-sm font-semibold text-slate-700 mb-1"
            >
              Player Name
            </label>
            <input
              id="playerName"
              type="text"
              placeholder="e.g., Alex"
              value={name}
              onChange={(e) => setname(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition disabled:opacity-50"
          >
            {loading ? 'Starting...' : 'Start Game'}
          </button>
        </form>
      </div>
    </section>
  );
}

export default MidSection;
