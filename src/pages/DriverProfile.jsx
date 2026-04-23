import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import BackgroundHero from '../components/BackgroundHero';
import { drivers, events } from '../data/events';

function StatPanel({ label, value }) {
  return (
    <div className="glass-panel rounded-[1.5rem] border border-neon/20 bg-panel/90 p-5 shadow-neon transition duration-300 hover:border-neonSoft/60 hover:shadow-neon-strong">
      <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">{label}</p>
      <p className="mt-3 text-3xl font-black uppercase tracking-[0.08em] text-white">{value}</p>
    </div>
  );
}

function DriverProfile() {
  const { slug } = useParams();
  const driver = useMemo(() => drivers.find((item) => item.slug === slug), [slug]);
  const upcomingRaces = useMemo(() => {
    if (!driver) {
      return [];
    }

    return events.filter((event) =>
      event.drivers.some((eventDriver) => eventDriver.slug === driver.slug)
    );
  }, [driver]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!driver) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-black text-zinc-200">
        <BackgroundHero />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl items-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="glass-panel w-full rounded-[2rem] border border-white/10 bg-panel/90 p-8 shadow-neon-strong">
            <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Driver Not Found</p>
            <h1 className="mt-4 text-4xl font-black uppercase tracking-[0.12em] text-white">
              No driver matched this profile
            </h1>
            <Link
              to="/"
              className="mt-8 inline-flex rounded-full border border-neonSoft/60 bg-neon/15 px-6 py-4 text-sm font-black uppercase tracking-[0.26em] text-neonSoft transition hover:shadow-neon-strong"
            >
              Back To Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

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
            <div className="flex flex-wrap gap-3">
              {upcomingRaces.slice(0, 2).map((event) => (
                <Link
                  key={event.slug}
                  to={`/events/${event.slug}`}
                  className="inline-flex rounded-full border border-neonSoft/50 bg-neon/15 px-5 py-3 text-xs font-black uppercase tracking-[0.24em] text-neonSoft transition hover:shadow-neon-strong"
                >
                  View {event.title}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 pb-20 sm:px-6 lg:px-8">
          <section className="glass-panel overflow-hidden rounded-[2rem] border border-neon/20 bg-panel/90 shadow-neon-strong">
            <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative min-h-[24rem]">
                <img
                  src={driver.image}
                  alt={driver.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(29,155,255,0.24),transparent_35%)]" />
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Driver Profile</p>
                <h1 className="mt-4 text-4xl font-black uppercase tracking-[0.12em] text-white sm:text-5xl">
                  {driver.name}
                </h1>
                <div className="mt-6 flex flex-wrap gap-3">
                  {[
                    `#${driver.number}`,
                    driver.class,
                    driver.hometown
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-neon/40 bg-neon/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.16em] text-neonSoft shadow-neon"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-black/45 p-5 shadow-neon">
                  <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">Car / Chassis</p>
                  <p className="mt-2 text-xl font-black uppercase tracking-[0.08em] text-white">
                    {driver.car}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatPanel label="Wins" value={driver.wins} />
            <StatPanel label="Podiums" value={driver.podiums} />
            <StatPanel label="Starts" value={driver.starts} />
            <StatPanel label="Points Rank" value={driver.pointsRank} />
          </section>

          <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="glass-panel rounded-[2rem] border border-white/10 bg-panel/90 p-6 shadow-neon sm:p-8">
              <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Biography</p>
              <h2 className="mt-3 text-3xl font-black uppercase tracking-[0.12em] text-white">
                Driver Snapshot
              </h2>
              <p className="mt-6 max-w-3xl text-sm leading-8 text-zinc-300 sm:text-base">
                {driver.bio}
              </p>
            </div>

            <div className="glass-panel rounded-[2rem] border border-white/10 bg-panel/90 p-6 shadow-neon sm:p-8">
              <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Upcoming Races</p>
              <h2 className="mt-3 text-3xl font-black uppercase tracking-[0.12em] text-white">
                Entered Events
              </h2>
              <div className="mt-6 space-y-3">
                {upcomingRaces.map((event) => (
                  <Link
                    key={event.slug}
                    to={`/events/${event.slug}`}
                    className="group flex items-center justify-between rounded-[1.25rem] border border-white/10 bg-black/45 px-5 py-4 transition duration-300 hover:border-neonSoft/60 hover:shadow-neon-strong"
                  >
                    <div>
                      <p className="text-sm font-black uppercase tracking-[0.1em] text-white">
                        {event.title}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.24em] text-zinc-500">
                        {event.date} • {event.location}
                      </p>
                    </div>
                    <span className="text-xs font-black uppercase tracking-[0.24em] text-neonSoft">
                      Open
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default DriverProfile;
