import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import BackgroundHero from '../components/BackgroundHero';
import EventTabs from '../components/EventTabs';
import { events } from '../data/events';
import { tracks } from '../data/tracks';

function getCountdownParts(targetDate) {
  const difference = targetDate.getTime() - Date.now();

  if (difference <= 0) {
    return null;
  }

  const totalSeconds = Math.floor(difference / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

function buildMapLinks(track) {
  if (!track) {
    return {
      openStreetMapUrl: 'https://www.openstreetmap.org',
      googleMapsUrl: 'https://www.google.com/maps',
      embedUrl: 'https://www.openstreetmap.org/export/embed.html'
    };
  }

  const { lat, lng } = track;
  const delta = 0.02;

  return {
    openStreetMapUrl: `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=13/${lat}/${lng}`,
    googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${track.name} ${track.location}`
    )}`,
    embedUrl: `https://www.openstreetmap.org/export/embed.html?bbox=${lng - delta}%2C${lat - delta}%2C${lng + delta}%2C${lat + delta}&layer=mapnik&marker=${lat}%2C${lng}`
  };
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-black/45 p-5 shadow-neon">
      <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">{label}</p>
      <p className="mt-3 text-xl font-black uppercase tracking-[0.08em] text-white">{value}</p>
    </div>
  );
}

function EventDetails() {
  const { slug } = useParams();
  const event = useMemo(() => events.find((item) => item.slug === slug), [slug]);
  const track = useMemo(
    () => tracks.find((item) => item.name === event?.trackName) ?? null,
    [event]
  );
  const mapLinks = useMemo(() => buildMapLinks(track), [track]);
  const [countdown, setCountdown] = useState(() =>
    event ? getCountdownParts(new Date(event.dateTime)) : null
  );
  const [currentImage, setCurrentImage] = useState(0);
  const heroImages = event?.images?.length ? event.images : [];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    setCurrentImage(0);
  }, [slug]);

  useEffect(() => {
    if (!event) {
      return undefined;
    }

    const targetDate = new Date(event.dateTime);
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts(targetDate));
    }, 1000);

    setCountdown(getCountdownParts(targetDate));

    return () => window.clearInterval(timer);
  }, [event]);

  useEffect(() => {
    if (heroImages.length <= 1) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [heroImages.length]);

  const handlePreviousImage = () => {
    setCurrentImage((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const handleNextImage = () => {
    setCurrentImage((prev) => (prev + 1) % heroImages.length);
  };

  if (!event) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-black text-zinc-200">
        <BackgroundHero />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl items-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="glass-panel w-full rounded-[2rem] border border-white/10 bg-panel/90 p-8 shadow-neon-strong">
            <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Event Not Found</p>
            <h1 className="mt-4 text-4xl font-black uppercase tracking-[0.12em] text-white">
              No race matched this event slug
            </h1>
            <p className="mt-4 max-w-2xl text-sm text-zinc-400 sm:text-base">
              The event link may be outdated, or the page has not been added to the schedule yet.
            </p>
            <Link
              to="/"
              className="mt-8 inline-flex rounded-full border border-neonSoft/60 bg-neon/15 px-6 py-4 text-sm font-black uppercase tracking-[0.26em] text-neonSoft transition hover:shadow-neon-strong"
            >
              Back To Events
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden bg-black text-zinc-200">
      <BackgroundHero />
      <div className="relative z-10">
        <section className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a
              href="/#events"
              className="inline-flex rounded-full border border-white/10 bg-black/45 px-5 py-3 text-xs font-bold uppercase tracking-[0.24em] text-zinc-200 transition hover:border-neon/40 hover:text-white"
            >
              Back To Events
            </a>
            <div className="flex flex-wrap gap-3">
              <a
                href={event.ticketLink}
                target="_blank"
                rel="noreferrer"
                className="animate-pulseGlow inline-flex rounded-full border border-neonSoft/60 bg-gradient-to-r from-neon to-cyan-300 px-5 py-3 text-xs font-black uppercase tracking-[0.24em] text-black transition hover:shadow-neon-strong"
              >
                Buy Tickets
              </a>
              <a
                href={mapLinks.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full border border-neonSoft/50 bg-neon/15 px-5 py-3 text-xs font-black uppercase tracking-[0.24em] text-neonSoft transition hover:shadow-neon-strong"
              >
                View Track
              </a>
            </div>
          </div>
        </section>

        <main className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 pb-20 sm:px-6 lg:px-8">
          <section className="glass-panel overflow-hidden rounded-[2rem] border border-neon/20 bg-panel/90 shadow-neon-strong">
            <div className="relative">
              {heroImages.map((image, index) => (
                <img
                  key={image}
                  src={image}
                  alt={event.title}
                  className={`absolute inset-0 w-full h-[450px] object-cover rounded-2xl transition-opacity duration-700 ${
                    index === currentImage ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
              <div className="relative h-[450px] overflow-hidden rounded-2xl shadow-[0_0_40px_rgba(37,99,235,0.25)]" />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_top_right,rgba(29,155,255,0.24),transparent_32%)]" />
              {heroImages.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={handlePreviousImage}
                    className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-neonSoft/60 bg-black/50 text-2xl text-neonSoft shadow-neon transition hover:scale-105 hover:shadow-neon-strong"
                    aria-label="Previous hero image"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-neonSoft/60 bg-black/50 text-2xl text-neonSoft shadow-neon transition hover:scale-105 hover:shadow-neon-strong"
                    aria-label="Next hero image"
                  >
                    ›
                  </button>
                </>
              ) : null}
              <div className="absolute inset-x-0 bottom-0 flex min-h-[24rem] flex-col justify-end p-6 sm:p-8 lg:p-10">
                <div className="max-w-4xl space-y-5">
                  <span className="inline-flex w-fit rounded-full border border-neon/30 bg-neon/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-neonSoft">
                    {event.badge}
                  </span>
                  <h1 className="text-4xl font-black uppercase tracking-[0.12em] text-white sm:text-5xl lg:text-6xl">
                    {event.title}
                  </h1>
                  <p className="max-w-3xl text-sm leading-7 text-zinc-200 sm:text-base">
                    {event.description}
                  </p>
                </div>
              </div>
              {heroImages.length > 1 ? (
                <div className="absolute inset-x-0 bottom-5 flex justify-center gap-3">
                  {heroImages.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setCurrentImage(index)}
                      aria-label={`Show hero image ${index + 1}`}
                      className={`h-3 w-3 rounded-full border transition ${
                        index === currentImage
                          ? 'border-neonSoft bg-neonSoft shadow-neon-strong'
                          : 'border-white/30 bg-white/20 hover:border-neonSoft/60'
                      }`}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </section>

          <EventTabs event={event} />

          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Date" value={event.date} />
            <StatCard label="Time" value={event.time} />
            <StatCard label="Location" value={event.location} />
            <StatCard label="Status" value={event.status} />
          </section>

          {countdown ? (
            <section className="glass-panel rounded-[2rem] border border-neon/20 bg-panel/90 p-6 shadow-neon">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Countdown</p>
                  <h2 className="mt-3 text-3xl font-black uppercase tracking-[0.14em] text-white">
                    Green Flag Incoming
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {[
                    { label: 'Days', value: countdown.days },
                    { label: 'Hours', value: countdown.hours },
                    { label: 'Minutes', value: countdown.minutes },
                    { label: 'Seconds', value: countdown.seconds }
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-[1.5rem] border border-white/10 bg-black/55 px-6 py-5 text-center shadow-neon"
                    >
                      <p className="text-3xl font-black text-white">{String(item.value).padStart(2, '0')}</p>
                      <p className="mt-2 text-xs uppercase tracking-[0.3em] text-zinc-500">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ) : null}

          <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <div className="glass-panel rounded-[2rem] border border-white/10 bg-panel/90 p-6 shadow-neon">
                <h2 className="text-2xl font-black uppercase tracking-[0.12em] text-white">
                  Race Overview
                </h2>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <StatCard label="Purse" value={event.purse} />
                  <StatCard label="Laps" value={`${event.laps} Laps`} />
                  <StatCard label="Weather" value={event.weather} />
                  <StatCard label="Ticket Price" value={event.ticketPrice} />
                </div>
                <div className="mt-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Classes</p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {event.classes.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-neon/40 bg-neon/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.14em] text-neonSoft shadow-neon"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-black/45 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">Rules</p>
                  <p className="mt-3 text-sm leading-7 text-zinc-300 sm:text-base">{event.rules}</p>
                </div>
              </div>

              <div className="glass-panel rounded-[2rem] border border-white/10 bg-panel/90 p-6 shadow-neon">
                <div>
                  <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Driver Lineup</p>
                  <h2 className="mt-2 text-2xl font-black uppercase tracking-[0.12em] text-white">
                    Expected Headliners
                  </h2>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {event.driverLineup.map((driver, index) => (
                    <div
                      key={driver}
                      className="rounded-[1.5rem] border border-white/10 bg-black/45 p-5 shadow-neon"
                    >
                      <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
                        Driver {String(index + 1).padStart(2, '0')}
                      </p>
                      <p className="mt-3 text-xl font-black uppercase tracking-[0.08em] text-white">
                        {driver}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="glass-panel rounded-[2rem] border border-white/10 bg-panel/90 p-6 shadow-neon">
                <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Track Map</p>
                <h2 className="mt-2 text-2xl font-black uppercase tracking-[0.12em] text-white">
                  Venue Positioning
                </h2>
                <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/50">
                  <iframe
                    title={`${event.trackName} map`}
                    src={mapLinks.embedUrl}
                    className="h-80 w-full border-0"
                    loading="lazy"
                  />
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={mapLinks.openStreetMapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex rounded-full border border-white/10 bg-black/45 px-4 py-3 text-xs font-bold uppercase tracking-[0.24em] text-zinc-200 transition hover:border-neon/40 hover:text-white"
                  >
                    OpenStreetMap
                  </a>
                  <a
                    href={mapLinks.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex rounded-full border border-neonSoft/50 bg-neon/15 px-4 py-3 text-xs font-black uppercase tracking-[0.24em] text-neonSoft transition hover:shadow-neon-strong"
                  >
                    Google Maps
                  </a>
                </div>
              </div>

              <div className="glass-panel rounded-[2rem] border border-white/10 bg-panel/90 p-6 shadow-neon">
                <p className="text-sm uppercase tracking-[0.38em] text-neonSoft">Payout Breakdown</p>
                <h2 className="mt-2 text-2xl font-black uppercase tracking-[0.12em] text-white">
                  Money On The Board
                </h2>
                <div className="mt-6 space-y-3">
                  {event.payoutBreakdown.map((payout) => (
                    <div
                      key={payout.position}
                      className="flex items-center justify-between rounded-[1.25rem] border border-white/10 bg-black/45 px-5 py-4"
                    >
                      <p className="text-sm font-bold uppercase tracking-[0.16em] text-zinc-200">
                        {payout.position}
                      </p>
                      <p className="text-lg font-black uppercase tracking-[0.08em] text-neonSoft">
                        {payout.amount}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default EventDetails;
