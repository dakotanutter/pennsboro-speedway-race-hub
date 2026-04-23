import TrackGraphic from './TrackGraphic';

function buildTrackMapUrl(lat, lng) {
  return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}&layers=N`;
}

function TrackCard({ track }) {
  const latitude = track.latitude ?? track.lat;
  const longitude = track.longitude ?? track.lng;
  const mapUrl = buildTrackMapUrl(latitude, longitude);

  return (
    <a
      href={mapUrl}
      target="_blank"
      rel="noreferrer"
      className="group glass-panel track-scanlines relative block overflow-hidden rounded-[1.75rem] border border-neon/25 bg-panel/90 shadow-neon transition duration-500 hover:scale-[1.02] hover:border-neonSoft/60 hover:shadow-neon-strong"
      aria-label={`Open aerial map for ${track.name}`}
    >
      <div className="relative overflow-hidden transition duration-700 group-hover:scale-[1.03]">
        <TrackGraphic track={track} />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(29,155,255,0.15),transparent_45%)] opacity-70 transition duration-500 group-hover:opacity-100" />
        <div className="track-fog pointer-events-none absolute inset-0 opacity-40" />
      </div>

      <div className="space-y-4 p-5">
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-400">
          <span className="rounded-full border border-neon/30 bg-neon/10 px-3 py-2 text-neonSoft">
            {track.type}
          </span>
          <span>{track.location}</span>
        </div>

        {track.description ? (
          <p className="text-sm leading-6 text-zinc-300">{track.description}</p>
        ) : null}

        {track.featuredEvents?.length ? (
          <div className="space-y-2 border-t border-white/10 pt-4">
            <p className="text-xs uppercase tracking-[0.32em] text-zinc-500">Featured Events</p>
            <div className="flex flex-wrap gap-2">
              {track.featuredEvents.map((event) => (
                <span
                  key={event}
                  className="rounded-full border border-white/10 bg-black/50 px-3 py-2 text-xs uppercase tracking-[0.22em] text-zinc-200"
                >
                  {event}
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <div className="pointer-events-none absolute inset-0 animate-pulseGlow opacity-60" />
    </a>
  );
}

export default TrackCard;
