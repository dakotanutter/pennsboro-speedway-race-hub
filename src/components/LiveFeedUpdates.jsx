function LiveFeedUpdates({ updates, nextEvent }) {
  return (
    <section className="glass-panel rounded-[2rem] border border-neon/20 bg-panel/90 p-6 shadow-neon sm:p-8">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Race Updates</p>
        <h2 className="text-3xl font-black uppercase tracking-[0.12em] text-white">
          Trackside Feed
        </h2>
      </div>

      <div className="mt-6 space-y-3">
        {updates.map((update) => (
          <article
            key={update}
            className="rounded-[1.5rem] border border-white/10 bg-black/45 p-5 shadow-neon transition duration-300 hover:border-neonSoft/60 hover:shadow-neon-strong"
          >
            <p className="text-sm font-semibold leading-7 text-zinc-200 sm:text-base">{update}</p>
          </article>
        ))}

        {nextEvent ? (
          <article className="rounded-[1.5rem] border border-neon/30 bg-neon/10 p-5 shadow-neon">
            <p className="text-xs uppercase tracking-[0.28em] text-neonSoft">Next Event</p>
            <p className="mt-2 text-lg font-black uppercase tracking-[0.08em] text-white">
              {nextEvent.event}
            </p>
            <p className="mt-2 text-sm text-zinc-300">
              {nextEvent.dateLabel ?? nextEvent.date}
            </p>
          </article>
        ) : null}
      </div>
    </section>
  );
}

export default LiveFeedUpdates;
