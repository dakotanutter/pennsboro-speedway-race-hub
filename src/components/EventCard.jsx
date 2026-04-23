import { Link } from 'react-router-dom';

function EventCard({ event }) {
  const cardImage = event.images?.[0];

  return (
    <Link to={`/events/${event.slug}`} className="group block h-full">
      <article className="glass-panel relative h-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-panel/90 shadow-neon transition duration-300 hover:scale-[1.03] hover:border-neon/40 hover:shadow-neon-strong">
        <div
          className="h-56 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0.08), rgba(0, 0, 0, 0.7)), url(${cardImage})`
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(29,155,255,0.22),transparent_32%)] opacity-0 transition duration-300 group-hover:opacity-100" />
        <div className="relative flex h-[calc(100%-14rem)] flex-col justify-between gap-6 p-6">
          <div className="space-y-4">
            <span className="inline-flex rounded-full border border-neon/25 bg-neon/10 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-neonSoft">
              {event.badge}
            </span>

            <div>
              <h3 className="text-2xl font-black uppercase tracking-[0.1em] text-white">
                {event.title}
              </h3>
              <p className="mt-3 text-sm text-zinc-400">
                {event.date} • {event.time}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-5">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">{event.location}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.24em] text-zinc-400">
                Click for full event details
              </p>
            </div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-neonSoft">
              {event.purse}
            </p>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default EventCard;
