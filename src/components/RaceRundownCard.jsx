function RaceRundownCard({ item, index }) {
  return (
    <article className="group glass-panel relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5 p-5 shadow-neon transition duration-300 hover:-translate-y-1 hover:border-neonSoft/60 hover:bg-neon/10 hover:shadow-neon-strong">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(29,155,255,0.2),transparent_38%)] opacity-0 transition duration-300 group-hover:opacity-100" />
      <div className="relative flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-neon/40 bg-neon/10 text-sm font-black uppercase tracking-[0.2em] text-neonSoft shadow-neon">
          {String(index + 1).padStart(2, '0')}
        </div>

        <div className="space-y-2">
          <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">Race Program</p>
          <h3 className="text-lg font-black uppercase tracking-[0.08em] text-white sm:text-xl">
            {item}
          </h3>
        </div>
      </div>
    </article>
  );
}

export default RaceRundownCard;
