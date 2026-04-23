import TrackCard from '../components/TrackCard';
import { tracks } from '../data/tracks';

function TrackExplorer() {
  return (
    <section id="track-map-explorer" className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.4em] text-neonSoft">Track Explorer</p>
        <h2 className="text-3xl font-black uppercase tracking-[0.16em] text-white sm:text-4xl">
          Track Graphic Generator System
        </h2>
        <p className="max-w-3xl text-sm text-zinc-400 sm:text-base">
          Raw coordinates are transformed into branded racing venue graphics with a canvas
          renderer, cinematic overlays, and neon broadcast styling. Adding a new track only
          requires updating <code>tracks.js</code>.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {tracks.map((track) => (
          <TrackCard key={track.name} track={track} />
        ))}
      </div>
    </section>
  );
}

export default TrackExplorer;
