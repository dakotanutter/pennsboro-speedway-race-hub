import { Link } from 'react-router-dom';
import BackgroundHero from '../components/BackgroundHero';
import EventCard from '../components/EventCard';
import FeaturedEvent from '../components/FeaturedEvent';
import Header from '../components/Header';
import LocalRaceFinder from '../components/LocalRaceFinder';
import { events, featuredEvent } from '../data/events';

function HomePage() {
  return (
    <div className="relative overflow-hidden bg-black text-zinc-200">
      <BackgroundHero />
      <div className="relative z-10">
        <Header />

        <main className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-4 pb-20 pt-8 sm:px-6 lg:px-8">
          <FeaturedEvent event={featuredEvent} />

          <section id="events" className="space-y-6">
            <div className="space-y-2">
              <p className="text-sm uppercase tracking-[0.4em] text-neonSoft">
                Upcoming Schedule
              </p>
              <h2 className="text-3xl font-black uppercase tracking-[0.16em] text-white sm:text-4xl">
                Race Week Pressure
              </h2>
              <p className="max-w-2xl text-sm text-zinc-400 sm:text-base">
                Every race card now launches into a dedicated event page with richer race-day
                info, action buttons, and room to grow into full landing pages.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {events.map((event) => (
                <EventCard key={event.slug} event={event} />
              ))}
            </div>
          </section>

          <LocalRaceFinder />

          <div className="rounded-2xl border border-blue-500/30 bg-white/5 p-6 text-center">
            Track illustration feature coming soon
          </div>

          <section className="glass-panel rounded-[2rem] border border-white/10 bg-panel/80 px-6 py-8 shadow-neon sm:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.35em] text-neonSoft">
                  Ready To Expand
                </p>
                <h3 className="text-2xl font-black uppercase tracking-[0.14em] text-white">
                  Built for Drivers, Results, Gallery, Live Race Night, Track Maps, and Local Race Finder
                </h3>
                <p className="max-w-3xl text-sm text-zinc-400 sm:text-base">
                  The event system now runs from one shared data source, which makes it easy to
                  keep adding race pages without rewriting the homepage.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs uppercase tracking-[0.24em] text-zinc-300 sm:flex sm:flex-wrap">
                {['Drivers', 'Results', 'Gallery', 'Track Maps', 'Local Races'].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-neon/40 bg-black/60 px-4 py-3 text-center shadow-neon"
                  >
                    {item}
                  </span>
                ))}
                <Link
                  to="/drivers-portal"
                  className="rounded-full border border-neonSoft/50 bg-neon/15 px-4 py-3 text-center text-neonSoft shadow-neon transition hover:shadow-neon-strong"
                >
                  Drivers Portal
                </Link>
                <Link
                  to="/live-race-night"
                  className="rounded-full border border-neonSoft/50 bg-neon/15 px-4 py-3 text-center text-neonSoft shadow-neon transition hover:shadow-neon-strong"
                >
                  Live Race Night
                </Link>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default HomePage;
