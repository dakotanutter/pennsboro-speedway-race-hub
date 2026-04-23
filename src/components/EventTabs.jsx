import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

const tabs = ['Overview', 'Drivers', 'Tickets', 'Rules'];

function DriverCard({ driver }) {
  return (
    <Link to={`/drivers/${driver.slug}`} className="group block">
      <article className="glass-panel rounded-[1.5rem] border border-neon/30 bg-black/45 p-5 shadow-neon transition duration-300 hover:-translate-y-1 hover:border-neonSoft/70 hover:shadow-neon-strong">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.3em] text-neonSoft">#{driver.number}</p>
          <h3 className="text-2xl font-black uppercase tracking-[0.08em] text-white">
            {driver.name}
          </h3>
        </div>

        <div className="mt-5 grid gap-3 text-sm text-zinc-300">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Hometown</p>
            <p className="mt-2 font-semibold text-white">{driver.hometown}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
            <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Car / Chassis</p>
            <p className="mt-2 font-semibold text-white">{driver.car}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Class</p>
              <p className="mt-2 font-semibold text-white">{driver.class}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Wins</p>
              <p className="mt-2 font-semibold text-neonSoft">{driver.wins}</p>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

function EventTabs({ event }) {
  const [activeTab, setActiveTab] = useState('Overview');

  const tabContent = useMemo(() => {
    if (activeTab === 'Drivers') {
      return (
        <div className="space-y-5">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Driver Roster</p>
            <h2 className="text-3xl font-black uppercase tracking-[0.12em] text-white">
              Confirmed Competitors
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {event.drivers.map((driver) => (
              <DriverCard key={`${driver.number}-${driver.name}`} driver={driver} />
            ))}
          </div>
        </div>
      );
    }

    if (activeTab === 'Tickets') {
      return (
        <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Tickets</p>
            <h2 className="text-3xl font-black uppercase tracking-[0.12em] text-white">
              Grandstand Access
            </h2>
            <p className="max-w-3xl text-sm leading-7 text-zinc-300 sm:text-base">
              General admission for this event is {event.ticketPrice}. Lock in your seat early
              for the best access to the feature, support classes, and race-night atmosphere.
            </p>
          </div>

          <a
            href={event.ticketLink}
            target="_blank"
            rel="noreferrer"
            className="animate-pulseGlow inline-flex rounded-full border border-neonSoft/60 bg-gradient-to-r from-neon to-cyan-300 px-6 py-4 text-sm font-black uppercase tracking-[0.24em] text-black transition hover:shadow-neon-strong"
          >
            Buy Tickets
          </a>
        </div>
      );
    }

    if (activeTab === 'Rules') {
      return (
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Rules</p>
          <h2 className="text-3xl font-black uppercase tracking-[0.12em] text-white">
            Tech And Competition Notes
          </h2>
          <div className="rounded-[1.5rem] border border-white/10 bg-black/45 p-5 text-sm leading-7 text-zinc-300 shadow-neon">
            {event.rules}
          </div>
        </div>
      );
    }

    return (
      <div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Overview</p>
          <h2 className="text-3xl font-black uppercase tracking-[0.12em] text-white">
            Event Breakdown
          </h2>
          <p className="max-w-3xl text-sm leading-7 text-zinc-300 sm:text-base">
            {event.description}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[1.5rem] border border-white/10 bg-black/45 p-4 shadow-neon">
            <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Purse</p>
            <p className="mt-2 text-xl font-black text-white">{event.purse}</p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-black/45 p-4 shadow-neon">
            <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Laps</p>
            <p className="mt-2 text-xl font-black text-white">{event.laps}</p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-black/45 p-4 shadow-neon">
            <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Weather</p>
            <p className="mt-2 text-xl font-black text-white">{event.weather}</p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-black/45 p-4 shadow-neon">
            <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Classes</p>
            <p className="mt-2 text-xl font-black text-white">{event.classes.join(' / ')}</p>
          </div>
        </div>
      </div>
    );
  }, [activeTab, event]);

  return (
    <section className="glass-panel rounded-[2rem] border border-neon/20 bg-panel/90 p-6 shadow-neon-strong sm:p-8">
      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`rounded-full border px-5 py-3 text-xs font-black uppercase tracking-[0.24em] transition duration-300 ${
              activeTab === tab
                ? 'border-neonSoft bg-neon/20 text-neonSoft shadow-neon-strong'
                : 'border-white/10 bg-black/45 text-zinc-300 hover:border-neon/40 hover:bg-neon/10 hover:text-white hover:shadow-neon'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-8 rounded-[1.75rem] border border-white/10 bg-black/35 p-6 shadow-neon">
        {tabContent}
      </div>
    </section>
  );
}

export default EventTabs;
