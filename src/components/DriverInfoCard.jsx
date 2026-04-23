const driverFields = [
  { label: 'Driver', key: 'name' },
  { label: 'Car Number', key: 'number' },
  { label: 'Class', key: 'class' },
  { label: 'Starting Position', key: 'start' },
  { label: 'Heat Race', key: 'heat' },
  { label: 'Pit Stall', key: 'pit' }
];

function DriverInfoCard({ driver }) {
  return (
    <article className="group glass-panel relative overflow-hidden rounded-[1.75rem] border border-neon/20 bg-panel/90 p-6 shadow-neon transition duration-300 hover:-translate-y-1 hover:border-neonSoft/60 hover:shadow-neon-strong">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(29,155,255,0.24),transparent_32%)] opacity-0 transition duration-300 group-hover:opacity-100" />
      <div className="relative flex items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="text-xs uppercase tracking-[0.36em] text-neonSoft">Race Team Access</p>
          <h3 className="mt-3 text-3xl font-black uppercase tracking-[0.08em] text-white">
            {driver.number}
          </h3>
        </div>

        <div className="rounded-full border border-neon/40 bg-neon/10 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-neonSoft shadow-neon">
          {driver.class}
        </div>
      </div>

      <div className="relative mt-5 grid gap-3 sm:grid-cols-2">
        {driverFields.map((field) => (
          <div
            key={field.key}
            className="rounded-[1.25rem] border border-white/10 bg-black/45 p-4 transition duration-300 group-hover:border-neon/20"
          >
            <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">{field.label}</p>
            <p className="mt-2 text-base font-semibold text-white">{driver[field.key]}</p>
          </div>
        ))}
      </div>
    </article>
  );
}

export default DriverInfoCard;
