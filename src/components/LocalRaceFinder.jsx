import { useMemo, useState } from 'react';
import { countyOptions, locationPresets, tracks } from '../data/tracks';
import calculateDistance from '../utils/calculateDistance';

function normalize(value) {
  return value.trim().toLowerCase();
}

function getDateValue(dateString) {
  return new Date(dateString).getTime();
}

function buildTrackMapUrl(lat, lng) {
  return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=12/${lat}/${lng}`;
}

function findPresetLocation(searchText, selectedCounty) {
  const query = normalize(searchText);
  const matchingPreset = locationPresets.find((preset) => {
    const matchesQuery =
      !query ||
      normalize(preset.label).includes(query) ||
      normalize(preset.city).includes(query) ||
      normalize(preset.county).includes(query) ||
      preset.zip.includes(query);

    const matchesCounty =
      selectedCounty === 'All Counties' || !selectedCounty || preset.county === selectedCounty;

    return matchesQuery && matchesCounty;
  });

  if (matchingPreset) {
    return matchingPreset;
  }

  const countyMatch =
    selectedCounty === 'All Counties'
      ? null
      : locationPresets.find((preset) => preset.county === selectedCounty);

  return countyMatch ?? locationPresets[0];
}

function formatDistance(distance) {
  return `${Math.round(distance)} miles away`;
}

function LocalRaceFinder() {
  const [searchText, setSearchText] = useState('');
  const [selectedCounty, setSelectedCounty] = useState('All Counties');
  const [selectedSort, setSelectedSort] = useState('closest');
  const [userLocation, setUserLocation] = useState(locationPresets[0]);
  const [locationStatus, setLocationStatus] = useState('Using Pennsboro, WV as your search origin.');

  const resolvedLocation = useMemo(() => {
    if (userLocation?.source === 'geolocation') {
      return userLocation;
    }

    return findPresetLocation(searchText, selectedCounty);
  }, [searchText, selectedCounty, userLocation]);

  const visibleTracks = useMemo(() => {
    const countyFiltered =
      selectedCounty === 'All Counties'
        ? tracks
        : tracks.filter((track) => track.county === selectedCounty);

    const query = normalize(searchText);
    const textFiltered = countyFiltered.filter((track) => {
      if (!query) {
        return true;
      }

      return [track.name, track.city, track.state, track.county, track.zip, track.upcomingRace]
        .filter(Boolean)
        .some((value) => normalize(String(value)).includes(query));
    });

    const withDistance = textFiltered.map((track) => ({
      ...track,
      distance: calculateDistance(
        resolvedLocation.lat,
        resolvedLocation.lng,
        track.lat,
        track.lng
      )
    }));

    return withDistance.sort((a, b) => {
      if (selectedSort === 'date') {
        return getDateValue(a.date) - getDateValue(b.date);
      }

      if (selectedSort === 'prize') {
        return b.purse - a.purse;
      }

      return a.distance - b.distance;
    });
  }, [resolvedLocation, searchText, selectedCounty, selectedSort]);

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus('Geolocation is not available in this browser, so preset WV locations are being used.');
      return;
    }

    setLocationStatus('Locating your nearest tracks...');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          label: 'Current Location',
          city: 'Your Area',
          county: selectedCounty === 'All Counties' ? 'Detected Region' : selectedCounty,
          zip: '',
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          source: 'geolocation'
        });
        setLocationStatus('Using your live location to rank tracks from nearest to farthest.');
      },
      () => {
        setLocationStatus('Unable to access your location. Showing results from the selected WV search area instead.');
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000
      }
    );
  };

  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
    setLocationStatus('Using your typed search area to rank nearby tracks.');
    if (userLocation?.source === 'geolocation') {
      setUserLocation(null);
    }
  };

  const handleCountyChange = (event) => {
    setSelectedCounty(event.target.value);
    setLocationStatus('Using your selected county to rank nearby tracks.');
    if (userLocation?.source === 'geolocation') {
      setUserLocation(null);
    }
  };

  return (
    <section
      id="local-races"
      className="glass-panel rounded-[2rem] border border-neon/20 bg-panel/90 p-6 shadow-neon-strong sm:p-8"
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">
            Find Local Races Near Me
          </p>
          <h2 className="text-3xl font-black uppercase tracking-[0.12em] text-white sm:text-4xl">
            Local Races Near You
          </h2>
          <p className="max-w-3xl text-sm text-zinc-400 sm:text-base">
            Search by city, county, or ZIP code, or use your current location to rank nearby
            tracks automatically from closest to farthest.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.3fr_0.8fr_auto]">
          <label className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-400">
              City / County / ZIP
            </span>
            <input
              type="text"
              value={searchText}
              onChange={handleSearchChange}
              placeholder="Search Pennsboro, Tyler County, or 26149"
              className="w-full rounded-2xl border border-white/10 bg-black/60 px-4 py-3 text-sm text-white outline-none transition focus:border-neonSoft focus:shadow-neon"
            />
          </label>

          <label className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-400">
              West Virginia County
            </span>
            <select
              value={selectedCounty}
              onChange={handleCountyChange}
              className="w-full rounded-2xl border border-white/10 bg-black/60 px-4 py-3 text-sm text-white outline-none transition focus:border-neonSoft focus:shadow-neon"
            >
              {countyOptions.map((county) => (
                <option key={county} value={county}>
                  {county}
                </option>
              ))}
            </select>
          </label>

          <div className="flex items-end">
            <button
              type="button"
              onClick={handleUseMyLocation}
              className="w-full rounded-2xl border border-neonSoft/50 bg-neon/15 px-5 py-3 text-sm font-black uppercase tracking-[0.22em] text-neonSoft transition hover:scale-[1.02] hover:shadow-neon-strong"
            >
              Use My Location
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-[1.5rem] border border-white/10 bg-black/40 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">Search Origin</p>
            <p className="mt-2 text-lg font-bold uppercase tracking-[0.08em] text-white">
              {resolvedLocation.label ?? `${resolvedLocation.city}, ${resolvedLocation.county}`}
            </p>
            <p className="mt-1 text-sm text-zinc-400">{locationStatus}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { value: 'closest', label: 'Closest' },
              { value: 'date', label: 'Date' },
              { value: 'prize', label: 'Prize Money' }
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setSelectedSort(option.value)}
                className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] transition ${
                  selectedSort === option.value
                    ? 'border-neonSoft bg-neon/20 text-neonSoft shadow-neon'
                    : 'border-white/10 bg-black/40 text-zinc-300 hover:border-neon/40 hover:text-white'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleTracks.length ? (
            visibleTracks.map((track) => (
              <article
                key={track.name}
                className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/55 p-5 shadow-neon transition duration-300 hover:scale-[1.02] hover:border-neonSoft/50 hover:shadow-neon-strong"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(29,155,255,0.18),transparent_36%)] opacity-0 transition duration-300 group-hover:opacity-100" />
                <div className="relative space-y-5">
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.3em] text-neonSoft">{track.type}</p>
                    <h3 className="text-2xl font-black uppercase tracking-[0.08em] text-white">
                      {track.name}
                    </h3>
                    <p className="text-sm text-zinc-400">
                      {track.city}, {track.state}
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                      <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                        Distance
                      </p>
                      <p className="mt-2 text-lg font-bold text-neonSoft">
                        {formatDistance(track.distance)}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                      <p className="text-[11px] uppercase tracking-[0.28em] text-zinc-500">Purse</p>
                      <p className="mt-2 text-lg font-bold text-white">{track.purseLabel}</p>
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-white/10 pt-4">
                    <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
                      Upcoming Event
                    </p>
                    <p className="text-lg font-semibold text-white">{track.upcomingRace}</p>
                    <p className="text-sm text-zinc-400">{track.date}</p>
                  </div>

                  <a
                    href={buildTrackMapUrl(track.lat, track.lng)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex rounded-full border border-neonSoft/50 bg-neon/15 px-5 py-3 text-xs font-black uppercase tracking-[0.24em] text-neonSoft transition hover:shadow-neon-strong"
                  >
                    Open Track
                  </a>
                </div>
              </article>
            ))
          ) : (
            <div className="rounded-[1.5rem] border border-white/10 bg-black/45 p-6 text-sm text-zinc-300 shadow-neon md:col-span-2 xl:col-span-3">
              No tracks matched that city, county, or ZIP filter. Try a different West Virginia area or use your current location.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default LocalRaceFinder;
