function RaceSchedulePanel({ raceData }) {
  const scheduleRows = [
    ['Actual Start Time', raceData?.actualStartTime],
    ['Pit Gates', raceData?.pitGateTime],
    ['Driver Meeting', raceData?.driverMeeting],
    ['Hot Laps', raceData?.hotLaps],
    ['Heat Races', raceData?.heatRaces],
    ['Feature Race', raceData?.featureRace]
  ].filter(([, value]) => Boolean(value));

  const fallbackRows = raceData?.nextEvent
    ? [
        ['Next Scheduled Event', raceData.nextEvent.event],
        ['Date', raceData.nextEvent.date]
      ]
    : [];

  const rows = scheduleRows.length ? scheduleRows : fallbackRows;

  return (
    <section className="glass-panel rounded-[2rem] border border-neon/20 bg-panel/90 p-6 shadow-neon sm:p-8">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Official Program</p>
        <h2 className="text-3xl font-black uppercase tracking-[0.12em] text-white sm:text-4xl">
          Race Schedule
        </h2>
      </div>

      <div className="mt-6 grid gap-4">
        {rows.length ? (
          rows.map(([label, value]) => (
            <article
              key={label}
              className="rounded-[1.5rem] border border-white/10 bg-black/45 p-5 shadow-neon transition duration-300 hover:border-neonSoft/50 hover:shadow-neon-strong"
            >
              <p className="text-[11px] uppercase tracking-[0.3em] text-zinc-500">{label}</p>
              <p className="mt-3 text-lg font-black uppercase tracking-[0.08em] text-white">
                {value}
              </p>
            </article>
          ))
        ) : (
          <div className="rounded-[1.5rem] border border-white/10 bg-black/45 p-5 text-sm text-zinc-300 shadow-neon">
            Official race-night times have not been posted on Pennsboro Speedway or MyRacePass yet.
          </div>
        )}
      </div>
    </section>
  );
}

export default RaceSchedulePanel;
