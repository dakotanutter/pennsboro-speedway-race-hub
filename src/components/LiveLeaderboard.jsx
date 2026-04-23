function LiveLeaderboard({ entries, heading = 'Running Order' }) {
  return (
    <section className="glass-panel rounded-[2rem] border border-neon/20 bg-panel/90 p-6 shadow-neon sm:p-8">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Live Leaderboard</p>
        <h2 className="text-3xl font-black uppercase tracking-[0.12em] text-white">
          {heading}
        </h2>
      </div>

      <div className="mt-6 space-y-3">
        {entries.length ? (
          entries.map((entry, index) => (
            <article
              key={`${entry.pos ?? index}-${entry.name}`}
              className="grid gap-4 rounded-[1.5rem] border border-white/10 bg-black/45 p-5 shadow-neon transition duration-300 hover:border-neonSoft/60 hover:shadow-neon-strong md:grid-cols-[auto_1fr_auto_auto]"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-neon/40 bg-neon/10 text-xl font-black text-neonSoft shadow-neon">
                {entry.pos ?? index + 1}
              </div>

              <div>
                <p className="text-lg font-black uppercase tracking-[0.08em] text-white">
                  {entry.name}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.28em] text-zinc-500">
                  Position {entry.pos ?? index + 1}
                </p>
              </div>

              <div className="rounded-[1rem] border border-white/10 bg-white/5 px-4 py-3 text-center">
                <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Car</p>
                <p className="mt-2 text-sm font-black uppercase tracking-[0.16em] text-white">
                  {entry.car ?? 'N/A'}
                </p>
              </div>

              <div className="rounded-[1rem] border border-white/10 bg-white/5 px-4 py-3 text-center">
                <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Gap</p>
                <p className="mt-2 text-sm font-black uppercase tracking-[0.16em] text-neonSoft">
                  {entry.gap ?? 'N/A'}
                </p>
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-[1.5rem] border border-white/10 bg-black/45 p-5 text-sm text-zinc-300 shadow-neon">
            No official running order is currently available from live timing or posted results.
          </div>
        )}
      </div>
    </section>
  );
}

export default LiveLeaderboard;
