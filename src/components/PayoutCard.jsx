function PayoutCard({ payout }) {
  return (
    <article className="group glass-panel relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/45 p-5 shadow-neon transition duration-300 hover:-translate-y-1 hover:border-neonSoft/60 hover:bg-neon/10 hover:shadow-neon-strong">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(88,184,255,0.22),transparent_34%)] opacity-0 transition duration-300 group-hover:opacity-100" />
      <div className="relative flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-zinc-500">Finishing Position</p>
          <h3 className="mt-2 text-2xl font-black uppercase tracking-[0.08em] text-white">
            P{payout.pos}
          </h3>
        </div>

        <div className="rounded-full border border-neonSoft/50 bg-neon/15 px-4 py-3 text-sm font-black uppercase tracking-[0.2em] text-neonSoft shadow-neon">
          {payout.payout}
        </div>
      </div>
    </article>
  );
}

export default PayoutCard;
