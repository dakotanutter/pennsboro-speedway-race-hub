function DriverLineupTable({ drivers, title, subtitle, emptyMessage }) {
  return (
    <section className="glass-panel rounded-[2rem] border border-neon/20 bg-panel/90 p-6 shadow-neon sm:p-8">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">{subtitle}</p>
        <h2 className="text-3xl font-black uppercase tracking-[0.12em] text-white sm:text-4xl">
          {title}
        </h2>
      </div>

      <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/45 shadow-neon">
        {drivers.length ? (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead className="border-b border-white/10 bg-white/5">
                <tr className="text-[11px] uppercase tracking-[0.26em] text-zinc-500">
                  {['Pos', '#', 'Driver', 'Class', 'Heat', 'Start', 'Current'].map((heading) => (
                    <th key={heading} className="px-4 py-4 font-semibold">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {drivers.map((driver, index) => (
                  <tr
                    key={`${driver.number}-${driver.name}-${index}`}
                    className="border-b border-white/5 text-sm text-zinc-300 transition duration-300 hover:bg-white/5"
                  >
                    <td className="px-4 py-4 font-black text-neonSoft">
                      {driver.currentPosition ?? driver.finishPosition ?? index + 1}
                    </td>
                    <td className="px-4 py-4 font-semibold text-white">{driver.number ?? '—'}</td>
                    <td className="px-4 py-4 font-semibold text-white">{driver.name}</td>
                    <td className="px-4 py-4">{driver.class ?? '—'}</td>
                    <td className="px-4 py-4">{driver.heatAssignment ?? '—'}</td>
                    <td className="px-4 py-4">{driver.startingSpot ?? '—'}</td>
                    <td className="px-4 py-4">{driver.currentPosition ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-6 text-sm text-zinc-300">{emptyMessage}</div>
        )}
      </div>
    </section>
  );
}

export default DriverLineupTable;
