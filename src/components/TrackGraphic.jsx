import { useEffect, useMemo, useState } from 'react';
import {
  buildDefaultOvalPath,
  buildMapPreviewUrl,
  buildSvgPathFromGeometry,
  fetchTrackGeometry
} from '../utils/trackUtils';

function TrackGraphic({ trackName, location, className = '' }) {
  const [pathData, setPathData] = useState(buildDefaultOvalPath());
  const [status, setStatus] = useState('idle');
  const [source, setSource] = useState('fallback');
  const mapPreviewUrl = useMemo(() => buildMapPreviewUrl(location), [location]);

  useEffect(() => {
    if (!location?.lat || !location?.lng) {
      setPathData(buildDefaultOvalPath());
      setSource('fallback');
      setStatus('error');
      return undefined;
    }

    let cancelled = false;
    const controller = new AbortController();

    async function loadTrackGeometry() {
      setStatus('loading');

      try {
        const geometry = await fetchTrackGeometry({
          trackName,
          location,
          signal: controller.signal
        });

        if (cancelled) {
          return;
        }

        if (geometry?.length) {
          setPathData(buildSvgPathFromGeometry(geometry));
          setSource('overpass');
          setStatus('ready');
          return;
        }

        setPathData(buildDefaultOvalPath());
        setSource('fallback');
        setStatus('ready');
      } catch {
        if (cancelled) {
          return;
        }

        setPathData(buildDefaultOvalPath());
        setSource('fallback');
        setStatus('error');
      }
    }

    loadTrackGeometry();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [location, trackName]);

  return (
    <div
      className={`glass-panel relative overflow-hidden rounded-[1.75rem] border border-neon/25 bg-panel/90 shadow-neon ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(29,155,255,0.24),transparent_34%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08),rgba(0,0,0,0.62))]" />

      <div className="relative grid gap-6 p-5 lg:grid-cols-[1.15fr_0.85fr] lg:p-6">
        <div className="rounded-[1.5rem] border border-white/10 bg-black/50 p-4 shadow-neon">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-neonSoft">Track Illustration</p>
              <h3 className="mt-2 text-2xl font-black uppercase tracking-[0.08em] text-white">
                {trackName}
              </h3>
            </div>
            <span className="rounded-full border border-neon/30 bg-neon/10 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-neonSoft shadow-neon">
              {status === 'loading'
                ? 'Scanning OSM'
                : source === 'overpass'
                  ? 'Overpass Geometry'
                  : 'Fallback Oval'}
            </span>
          </div>

          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#04070d]">
            <div className="absolute inset-0 bg-hero-grid bg-[length:48px_48px] opacity-15" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_55%)]" />
            <svg
              viewBox="0 0 500 300"
              className="relative h-[320px] w-full"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label={`${trackName} track illustration`}
            >
              <defs>
                <filter id="track-glow">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <path
                d={pathData}
                stroke="rgba(59,130,246,0.22)"
                strokeWidth="18"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#track-glow)"
                className="drop-shadow-[0_0_15px_rgba(59,130,246,0.7)]"
              />
              <path
                d={pathData}
                stroke="#60a5fa"
                strokeWidth="5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="drop-shadow-[0_0_15px_rgba(59,130,246,0.7)]"
              />
              <path
                d={pathData}
                stroke="#dbeafe"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.9"
              />
            </svg>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-[1.5rem] border border-white/10 bg-black/50 p-4 shadow-neon">
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Approximate Location</p>
            <p className="mt-2 text-lg font-black uppercase tracking-[0.08em] text-white">
              {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
            </p>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              Geometry is queried from OpenStreetMap through Overpass and converted into a scaled
              neon SVG outline. If no usable shape is found, the generator falls back to a clean
              oval illustration automatically.
            </p>
          </div>

          <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/50 shadow-neon">
            <iframe
              title={`${trackName} map preview`}
              src={mapPreviewUrl}
              className="h-[320px] w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrackGraphic;
