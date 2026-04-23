function LiveStatusBanner({ raceData }) {
  const toneClasses = {
    green: 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.28)]',
    yellow: 'border-amber-400/40 bg-amber-500/10 text-amber-200 shadow-[0_0_18px_rgba(245,158,11,0.24)]',
    red: 'border-red-400/40 bg-red-500/10 text-red-200 shadow-[0_0_18px_rgba(248,113,113,0.24)]',
    blue: 'border-neonSoft/50 bg-neon/15 text-neonSoft shadow-neon'
  };

  const tone = toneClasses[raceData?.statusTone] ?? toneClasses.blue;

  return (
    <section className="glass-panel relative overflow-hidden rounded-[2rem] border border-neon/20 bg-panel/90 p-6 shadow-neon-strong sm:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(29,155,255,0.24),transparent_34%)]" />
      <div className="relative flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <span className={`rounded-full border px-4 py-2 text-xs font-black uppercase tracking-[0.24em] ${tone}`}>
              {raceData?.status ?? 'Status Unavailable'}
            </span>
            <span className="rounded-full border border-white/10 bg-black/45 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-zinc-300">
              Auto Refresh 30s
            </span>
          </div>

          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Live Race Data</p>
            <h1 className="text-neon text-3xl font-black uppercase tracking-[0.12em] text-white sm:text-5xl">
              {raceData?.event ?? 'Pennsboro Speedway'}
            </h1>
            <p className="max-w-3xl text-sm text-zinc-300 sm:text-base">
              {raceData?.dateLabel ?? 'Date not posted'}{raceData?.time ? ` • ${raceData.time}` : ''}
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-[1.5rem] border border-white/10 bg-black/45 p-4 shadow-neon">
            <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Lap</p>
            <p className="mt-2 text-2xl font-black uppercase tracking-[0.08em] text-white">
              {raceData?.lap ?? '—'}
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-black/45 p-4 shadow-neon">
            <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Total Laps</p>
            <p className="mt-2 text-2xl font-black uppercase tracking-[0.08em] text-white">
              {raceData?.totalLaps ?? '—'}
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-black/45 p-4 shadow-neon">
            <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Last Updated</p>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.12em] text-white">
              {raceData?.lastUpdated
                ? new Intl.DateTimeFormat('en-US', {
                    month: 'short',
                    day: 'numeric',
                    hour: 'numeric',
                    minute: '2-digit'
                  }).format(new Date(raceData.lastUpdated))
                : '—'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LiveStatusBanner;
