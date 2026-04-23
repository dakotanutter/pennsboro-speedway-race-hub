import { Link } from 'react-router-dom';

function FeaturedEvent({ event }) {
  return (
    <section
      id="featured-event"
      className="glass-panel relative overflow-hidden rounded-[2rem] border border-neon/20 bg-panel/90 p-6 shadow-neon-strong sm:p-8 lg:p-10"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(29,155,255,0.24),transparent_34%)]" />
      <div className="relative grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-5">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-neonSoft">Featured Event</p>
            <h2 className="mt-3 text-3xl font-black uppercase tracking-[0.12em] text-white sm:text-5xl">
              {event.title}
            </h2>
          </div>

          <p className="max-w-3xl text-sm leading-7 text-zinc-300 sm:text-base">
            {event.description}
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Date</p>
              <p className="mt-2 text-lg font-semibold text-white">{event.date}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Time</p>
              <p className="mt-2 text-lg font-semibold text-white">{event.time}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Location</p>
              <p className="mt-2 text-lg font-semibold text-white">{event.location}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Status / Purse</p>
              <p className="mt-2 text-lg font-semibold text-white">
                {event.status} / {event.purse}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 rounded-[1.75rem] border border-white/10 bg-black/45 p-6 shadow-neon">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.36em] text-neonSoft">Classes</p>
            <div className="flex flex-wrap gap-3">
              {event.classes.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-neon/40 bg-neon/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.16em] text-neonSoft shadow-neon"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <Link
            to={`/events/${event.slug}`}
            className="animate-pulseGlow rounded-full border border-neonSoft/60 bg-gradient-to-r from-neon to-cyan-300 px-6 py-4 text-center text-sm font-black uppercase tracking-[0.26em] text-black transition duration-300 hover:scale-[1.02] hover:shadow-neon-strong"
          >
            View Full Event Details
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FeaturedEvent;
