import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="relative min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl items-end px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        <div className="glass-panel max-w-4xl rounded-[2rem] border border-white/10 bg-black/40 p-6 shadow-neon-strong sm:p-10">
          <p className="mb-4 inline-flex rounded-full border border-neon/30 bg-neon/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.38em] text-neonSoft">
            Pennsboro Speedway Race Hub
          </p>

          <h1 className="text-neon text-5xl font-black uppercase leading-none tracking-[0.14em] text-white sm:text-7xl lg:text-8xl">
            Pennsboro Speedway
          </h1>

          <p className="mt-6 max-w-2xl text-base text-zinc-300 sm:text-xl">
            Aggressive race-night hub for schedules, results, and live events.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-zinc-200">
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-3 shadow-neon">
              Schedules
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-3 shadow-neon">
              Results
            </span>
            <Link
              to="/drivers-portal"
              className="rounded-full border border-neonSoft/50 bg-neon/15 px-4 py-3 text-neonSoft shadow-neon transition hover:shadow-neon-strong"
            >
              Drivers Portal
            </Link>
            <Link
              to="/live-race-night"
              className="rounded-full border border-neonSoft/50 bg-neon/15 px-4 py-3 text-neonSoft shadow-neon transition hover:shadow-neon-strong"
            >
              Live Race Night
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
