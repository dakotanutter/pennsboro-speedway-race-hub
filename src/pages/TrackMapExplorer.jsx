import { useMemo, useState } from 'react';
import TrackGraphic from '../components/TrackGraphic';
import { tracks } from '../data/tracks';

function findSuggestedTrack(searchText) {
  const normalized = searchText.trim().toLowerCase();

  return (
    tracks.find((track) => {
      const haystack = [track.name, track.city, track.county, track.location]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return normalized && haystack.includes(normalized);
    }) ?? tracks.find((track) => track.name === 'Pennsboro Speedway') ?? tracks[0]
  );
}

function TrackMapExplorer() {
  const initialTrack = tracks.find((track) => track.name === 'Pennsboro Speedway') ?? tracks[0];
  const [trackName, setTrackName] = useState(initialTrack?.name ?? 'Pennsboro Speedway');
  const [region, setRegion] = useState(initialTrack?.location ?? 'Pennsboro, West Virginia');
  const [activeTrack, setActiveTrack] = useState({
    trackName: initialTrack?.name ?? 'Pennsboro Speedway',
    location: {
      lat: initialTrack?.lat ?? 39.301,
      lng: initialTrack?.lng ?? -80.957
    }
  });

  const suggestedTrack = useMemo(
    () => findSuggestedTrack(`${trackName} ${region}`),
    [region, trackName]
  );

  const handleGenerate = () => {
    const resolvedTrack = suggestedTrack ?? initialTrack;

    setActiveTrack({
      trackName: trackName.trim() || resolvedTrack.name,
      location: {
        lat: resolvedTrack?.lat ?? 39.301,
        lng: resolvedTrack?.lng ?? -80.957
      }
    });
  };

  return (
    <section
      id="track-map-explorer"
      className="glass-panel rounded-[2rem] border border-neon/20 bg-panel/90 p-6 shadow-neon-strong sm:p-8"
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.4em] text-neonSoft">Track Explorer</p>
          <h2 className="text-3xl font-black uppercase tracking-[0.16em] text-white sm:text-4xl">
            Automatic Free Track Illustration Generator
          </h2>
          <p className="max-w-3xl text-sm text-zinc-400 sm:text-base">
            Generate a neon SVG track illustration from OpenStreetMap geometry using the free
            Overpass API, then compare it against a live map preview with no paid tools or API
            keys.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_1fr_auto]">
          <label className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-400">
              Track Name
            </span>
            <input
              type="text"
              value={trackName}
              onChange={(event) => setTrackName(event.target.value)}
              placeholder="Pennsboro Speedway"
              className="w-full rounded-2xl border border-white/10 bg-black/60 px-4 py-3 text-sm text-white outline-none transition focus:border-neonSoft focus:shadow-neon"
            />
          </label>

          <label className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-400">
              City / County
            </span>
            <input
              type="text"
              value={region}
              onChange={(event) => setRegion(event.target.value)}
              placeholder="Pennsboro, West Virginia"
              className="w-full rounded-2xl border border-white/10 bg-black/60 px-4 py-3 text-sm text-white outline-none transition focus:border-neonSoft focus:shadow-neon"
            />
          </label>

          <div className="flex items-end">
            <button
              type="button"
              onClick={handleGenerate}
              className="animate-pulseGlow w-full rounded-2xl border border-neonSoft/60 bg-gradient-to-r from-neon to-cyan-300 px-5 py-3 text-sm font-black uppercase tracking-[0.22em] text-black transition hover:shadow-neon-strong"
            >
              Generate
            </button>
          </div>
        </div>

        <div className="rounded-[1.5rem] border border-white/10 bg-black/40 p-4 shadow-neon">
          <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">Resolved Search Area</p>
          <p className="mt-2 text-lg font-black uppercase tracking-[0.08em] text-white">
            {suggestedTrack?.name ?? activeTrack.trackName}
          </p>
          <p className="mt-1 text-sm text-zinc-400">
            Using approximate coordinates from {suggestedTrack?.location ?? region} to search for
            track-like geometry before falling back to a default oval if OpenStreetMap data is too
            sparse.
          </p>
        </div>

        <TrackGraphic
          trackName={activeTrack.trackName}
          location={activeTrack.location}
        />
      </div>
    </section>
  );
}

export default TrackMapExplorer;
