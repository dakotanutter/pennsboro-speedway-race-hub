import { Link } from 'react-router-dom';
import BackgroundHero from '../components/BackgroundHero';
import DriverLineupTable from '../components/DriverLineupTable';
import LiveStatusBanner from '../components/LiveStatusBanner';
import RaceSchedulePanel from '../components/RaceSchedulePanel';
import useLiveRaceData from '../hooks/useLiveRaceData';

function LiveRaceNight() {
  const { raceData, loading, error } = useLiveRaceData();
  const hasLiveRace = Boolean(raceData?.isLive);

  return (
    <div className="relative overflow-hidden bg-black text-zinc-200">
      <BackgroundHero />
      <div className="relative z-10">
        <section className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex rounded-full border border-white/10 bg-black/45 px-5 py-3 text-xs font-bold uppercase tracking-[0.24em] text-zinc-200 transition hover:border-neon/40 hover:text-white"
            >
              Back To Home
            </Link>
            <span className="rounded-full border border-neonSoft/50 bg-neon/15 px-5 py-3 text-xs font-black uppercase tracking-[0.24em] text-neonSoft shadow-neon">
              Live Race Night
            </span>
          </div>
        </section>

        <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 pb-20 sm:px-6 lg:px-8">
          {loading && !raceData ? (
            <div className="glass-panel rounded-[2rem] border border-neon/20 bg-panel/90 p-8 text-center shadow-neon-strong">
              <p className="text-sm font-black uppercase tracking-[0.28em] text-neonSoft">
                Loading live race data...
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

              {!hasLiveRace ? (
                <section className="glass-panel rounded-[2rem] border border-white/10 bg-black/45 p-6 shadow-neon sm:p-8">
                  <div className="space-y-3">
                    <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Fallback State</p>
                    <h2 className="text-3xl font-black uppercase tracking-[0.12em] text-white sm:text-4xl">
                      No live race currently active
                    </h2>
                    <p className="text-sm text-zinc-300 sm:text-base">
                      {raceData.nextEvent ? 'Next scheduled event:' : 'Pennsboro has not posted a new upcoming event yet.'}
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
                <DriverLineupTable
                  drivers={hasLiveRace ? raceData.currentRunningOrder : raceData.finalResults}
                  subtitle={hasLiveRace ? 'Race Monitor' : 'Official Results'}
                  title={hasLiveRace ? 'Current Running Order' : 'Final Results'}
                  emptyMessage={
                    hasLiveRace
                      ? 'Race Monitor has not published a live running order for Pennsboro yet.'
                      : 'No official Pennsboro result order is currently available from the connected sources.'
                  }
                />
              </section>

              <DriverLineupTable
                drivers={raceData.drivers ?? []}
                subtitle="MyRacePass + Race Sheets"
                title="Driver Lineup"
                emptyMessage={
                  raceData.nextEvent
                    ? 'A real Pennsboro lineup has not been posted yet for the connected event pages.'
                    : 'No Pennsboro lineup data is currently available from MyRacePass.'
                }
              />
            </>
          ) : null}
        </main>
      </div>
    </div>
  );
}

export default LiveRaceNight;
