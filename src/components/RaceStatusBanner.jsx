const flagStyles = {
  'GREEN FLAG': 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300',
  CAUTION: 'border-amber-400/50 bg-amber-500/15 text-amber-300',
  'RED FLAG': 'border-red-400/50 bg-red-500/15 text-red-300',
  'LIVE TIMING': 'border-sky-400/50 bg-sky-500/15 text-sky-300',
  'FINAL RESULTS': 'border-blue-400/50 bg-blue-500/15 text-blue-300',
  'COMMUNITY RESULTS': 'border-blue-400/50 bg-blue-500/15 text-blue-300',
  'NO RACE CURRENTLY LIVE': 'border-zinc-400/40 bg-white/5 text-zinc-300'
};

function RaceStatusBanner({ raceData }) {
  const statusStyle =
    flagStyles[raceData.status] ?? 'border-neonSoft/50 bg-neon/15 text-neonSoft';

  return (
    <section className="glass-panel overflow-hidden rounded-[2rem] border border-neon/20 bg-panel/90 p-6 shadow-neon-strong sm:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <div className="space-y-5">
          <span className="inline-flex rounded-full border border-red-400/40 bg-red-500/15 px-4 py-2 text-xs font-black uppercase tracking-[0.32em] text-red-300 shadow-[0_0_18px_rgba(248,113,113,0.35)]">
            {raceData.isLive ? 'Live Now' : 'Status Update'}
          </span>

          <h1 className="text-4xl font-black uppercase tracking-[0.12em] text-white sm:text-5xl lg:text-6xl">
            {raceData.event ?? 'Pennsboro Speedway'}
          </h1>

          <div className="flex flex-wrap gap-3">
            {raceData.lap && raceData.totalLaps ? (
              <span className="rounded-full border border-neon/40 bg-neon/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.16em] text-neonSoft shadow-neon">
                Lap {raceData.lap} / {raceData.totalLaps}
              </span>
            ) : null}

            <span
              className={`rounded-full border px-4 py-2 text-sm font-semibold uppercase tracking-[0.16em] shadow-neon ${statusStyle}`}
            >
              {raceData.status}
            </span>
          </div>

          <p className="max-w-3xl text-base text-zinc-300 sm:text-lg">
            {raceData.isLive
              ? `Leader: ${raceData.leader ?? 'Live data incoming'}`
              : `No race currently live at Pennsboro Speedway${
                  raceData.nextEvent?.event ? `. Next event: ${raceData.nextEvent.event}` : ''
                }`}
          </p>
        </div>

        <div className="rounded-[1.75rem] border border-white/10 bg-black/45 p-6 shadow-neon">
          <p className="text-sm uppercase tracking-[0.36em] text-neonSoft">Race Command</p>
          <div className="mt-5 space-y-4">
            <div className="rounded-[1.25rem] border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Leader</p>
              <p className="mt-2 text-2xl font-black uppercase tracking-[0.08em] text-white">
                {raceData.leader ?? 'Awaiting official timing'}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.25rem] border border-white/10 bg-white/5 p-4">
                <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Track</p>
                <p className="mt-2 text-lg font-black uppercase tracking-[0.08em] text-white">
                  {raceData.track}
                </p>
              </div>
              <div className="rounded-[1.25rem] border border-white/10 bg-white/5 p-4">
                <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Next Event</p>
                <p className="mt-2 text-lg font-black uppercase tracking-[0.08em] text-neonSoft">
                  {raceData.nextEvent?.event ?? 'Schedule pending'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RaceStatusBanner;
