import { Link } from 'react-router-dom';
import BackgroundHero from '../components/BackgroundHero';
import DriverLineupTable from '../components/DriverLineupTable';
import LiveStatusBanner from '../components/LiveStatusBanner';
import RaceSchedulePanel from '../components/RaceSchedulePanel';
import useLiveRaceData from '../hooks/useLiveRaceData';

function DriversPortal() {
  const { raceData, loading, error } = useLiveRaceData();

  return (
    <div className="relative overflow-hidden bg-black text-zinc-200">
      <BackgroundHero />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(29,155,255,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(88,184,255,0.12),transparent_28%)]" />

      <div className="relative z-10">
        <section className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex rounded-full border border-white/10 bg-black/45 px-5 py-3 text-xs font-bold uppercase tracking-[0.24em] text-zinc-200 transition duration-300 hover:border-neon/40 hover:text-white hover:shadow-neon"
            >
              Back To Home
            </Link>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/live-race-night"
                className="inline-flex rounded-full border border-white/10 bg-black/45 px-5 py-3 text-xs font-bold uppercase tracking-[0.24em] text-zinc-200 transition duration-300 hover:border-neon/40 hover:text-white hover:shadow-neon"
              >
                Live Race Night
              </Link>
              <span className="rounded-full border border-neonSoft/50 bg-neon/15 px-5 py-3 text-xs font-black uppercase tracking-[0.24em] text-neonSoft shadow-neon">
                Drivers Portal
              </span>
            </div>
          </div>
        </section>

        <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 pb-20 sm:px-6 lg:px-8">
          {loading && !raceData ? (
            <div className="glass-panel rounded-[2rem] border border-neon/20 bg-panel/90 p-8 text-center shadow-neon-strong">
              <p className="text-sm font-black uppercase tracking-[0.28em] text-neonSoft">
                Loading Pennsboro driver data...
              </p>
            </div>
          ) : null}

          {error ? (
            <div className="glass-panel rounded-[2rem] border border-red-400/30 bg-red-500/10 p-6 text-sm text-red-200 shadow-neon-strong">
              {error}
            </div>
          ) : null}

          {raceData ? (
            <>
              <LiveStatusBanner raceData={raceData} />

              {!raceData.isLive ? (
                <section className="glass-panel rounded-[2rem] border border-white/10 bg-black/45 p-6 shadow-neon sm:p-8">
                  <div className="space-y-3">
                    <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Portal Status</p>
                    <h2 className="text-3xl font-black uppercase tracking-[0.12em] text-white sm:text-4xl">
                      No live race currently active
                    </h2>
                    <p className="text-sm text-zinc-300 sm:text-base">
                      {raceData.nextEvent ? 'Next scheduled event:' : 'Pennsboro has not posted a future event yet.'}
                    </p>
                    {raceData.nextEvent ? (
                      <div className="inline-flex flex-col rounded-[1.5rem] border border-neonSoft/40 bg-neon/10 px-5 py-4 shadow-neon">
                        <span className="text-lg font-black uppercase tracking-[0.08em] text-white">
                          {raceData.nextEvent.event}
                        </span>
                        <span className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-neonSoft">
                          {raceData.nextEvent.date}
                        </span>
                      </div>
                    ) : null}
                  </div>
                </section>
              ) : null}

              <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
                <RaceSchedulePanel raceData={raceData} />

                <section className="glass-panel rounded-[2rem] border border-neon/20 bg-panel/90 p-6 shadow-neon sm:p-8">
                  <div className="space-y-2">
                    <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Drivers Portal</p>
                    <h2 className="text-3xl font-black uppercase tracking-[0.12em] text-white sm:text-4xl">
                      Team Access Notes
                    </h2>
                    <p className="max-w-3xl text-sm leading-7 text-zinc-300 sm:text-base">
                      This page combines Pennsboro Speedway schedule postings, MyRacePass event
                      entries and race sheets, and Race Monitor live timing whenever a Pennsboro
                      race is actively being scored.
                    </p>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[1.5rem] border border-white/10 bg-black/45 p-5 shadow-neon">
                      <p className="text-[11px] uppercase tracking-[0.3em] text-zinc-500">Race Name</p>
                      <p className="mt-3 text-lg font-black uppercase tracking-[0.08em] text-white">
                        {raceData.event ?? 'Not posted'}
                      </p>
                    </div>
                    <div className="rounded-[1.5rem] border border-white/10 bg-black/45 p-5 shadow-neon">
                      <p className="text-[11px] uppercase tracking-[0.3em] text-zinc-500">Race Date</p>
                      <p className="mt-3 text-lg font-black uppercase tracking-[0.08em] text-white">
                        {raceData.dateLabel ?? raceData.date ?? 'Not posted'}
                      </p>
                    </div>
                    <div className="rounded-[1.5rem] border border-white/10 bg-black/45 p-5 shadow-neon">
                      <p className="text-[11px] uppercase tracking-[0.3em] text-zinc-500">Start Time</p>
                      <p className="mt-3 text-lg font-black uppercase tracking-[0.08em] text-white">
                        {raceData.actualStartTime ?? 'Not posted'}
                      </p>
                    </div>
                    <div className="rounded-[1.5rem] border border-white/10 bg-black/45 p-5 shadow-neon">
                      <p className="text-[11px] uppercase tracking-[0.3em] text-zinc-500">Current Flag</p>
                      <p className="mt-3 text-lg font-black uppercase tracking-[0.08em] text-neonSoft">
                        {raceData.status}
                      </p>
                    </div>
                  </div>
                </section>
              </section>

              <DriverLineupTable
                drivers={raceData.drivers ?? []}
                subtitle="MyRacePass Entries + Race Sheets"
                title="Driver Lineup"
                emptyMessage={
                  raceData.nextEvent
                    ? 'Pennsboro lineup data is not posted yet for the current connected event.'
                    : 'No Pennsboro lineup data is currently available from the connected race sources.'
                }
              />
            </>
          ) : null}
        </main>
      </div>
    </div>
  );
}

export default DriversPortal;
