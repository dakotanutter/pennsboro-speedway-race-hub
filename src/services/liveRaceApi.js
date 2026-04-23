const MIRROR_PREFIX = 'https://r.jina.ai/http://';
const TRACK_NAME = 'Pennsboro Speedway';
const TRACK_ID = '2312';

const SOURCES = {
  officialSchedule: 'https://pennsborospeedway.com/schedule/',
  officialResults: 'https://pennsborospeedway.com/category/results/',
  myRacePassTrack: `https://www.myracepass.com/tracks/${TRACK_ID}`,
  myRacePassSchedule: `https://www.myracepass.com/tracks/${TRACK_ID}/schedule`,
  myRacePassAppTrack: `https://app.myracepass.com/tracks/${TRACK_ID}`,
  raceMonitorLive: 'https://www.race-monitor.com/live'
};

function toMirrorUrl(url) {
  return `${MIRROR_PREFIX}${url.replace(/^https?:\/\//, '')}`;
}

function normalizeText(value) {
  return value
    .replace(/\r/g, '')
    .replace(/â€”|â€“/g, '—')
    .replace(/\u00a0/g, ' ')
    .replace(/[ \t]+/g, ' ');
}

async function fetchMirrorText(url) {
  const response = await fetch(toMirrorUrl(url), {
    headers: { Accept: 'text/plain, text/html' }
  });

  if (!response.ok) {
    throw new Error(`Unable to fetch ${url}`);
  }

  return normalizeText(await response.text());
}

async function searchWeb(query) {
  try {
    const text = await fetchMirrorText(
      `https://duckduckgo.com/html/?q=${encodeURIComponent(query)}`
    );

    return Array.from(text.matchAll(/https?:\/\/[^\s)<"]+/g), (match) => match[0])
      .map((url) => url.replace(/[.,]+$/, ''))
      .filter((url) => !url.includes('duckduckgo.com'))
      .filter((url, index, list) => list.indexOf(url) === index);
  } catch {
    return [];
  }
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function dedupeBy(items, getKey) {
  const map = new Map();
  items.forEach((item) => map.set(getKey(item), item));
  return Array.from(map.values());
}

function parseMonthIndex(label) {
  const months = {
    jan: 0,
    feb: 1,
    mar: 2,
    apr: 3,
    may: 4,
    jun: 5,
    jul: 6,
    aug: 7,
    sep: 8,
    oct: 9,
    nov: 10,
    dec: 11
  };

  return months[label.slice(0, 3).toLowerCase()] ?? 0;
}

function formatIsoDate(year, monthLabel, day) {
  const date = new Date(Date.UTC(Number(year), parseMonthIndex(monthLabel), Number(day)));
  return date.toISOString().slice(0, 10);
}

function parseFlexibleDate(label, fallbackYear = new Date().getFullYear()) {
  const match = label.match(/([A-Za-z]+)\s+(\d{1,2})(?:,\s*(\d{4}))?/);
  if (!match) {
    return null;
  }

  return formatIsoDate(match[3] ?? fallbackYear, match[1], match[2]);
}

function toDisplayDate(isoDate) {
  if (!isoDate) {
    return null;
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(`${isoDate}T00:00:00`));
}

function getStatusTone(status) {
  const upper = (status ?? '').toUpperCase();

  if (upper.includes('GREEN')) {
    return 'green';
  }
  if (upper.includes('YELLOW') || upper.includes('CAUTION')) {
    return 'yellow';
  }
  if (upper.includes('RED')) {
    return 'red';
  }

  return 'blue';
}

function parseOfficialSchedule(text) {
  const yearGuess = new Date().getFullYear();
  const rows = Array.from(
    text.matchAll(/([A-Za-z]+\s+\d{1,2}(?:-[A-Za-z]+\s+\d{1,2}|-\d{1,2})?)\s+\|\s+([^\n|]+?)\s+\|\s+([^\n]+)/g)
  );

  return rows.map((match) => ({
    source: 'Pennsboro Speedway',
    event: match[2].trim(),
    date: parseFlexibleDate(match[1].split('-')[0].trim(), yearGuess),
    dateLabel: match[1].trim(),
    support: match[3].trim(),
    status: 'Scheduled',
    sourceUrl: SOURCES.officialSchedule
  }));
}

function parseMyRacePassSchedule(text) {
  const rows = Array.from(
    text.matchAll(
      /(?:Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday),\s+([A-Za-z]+)\s+(\d{1,2}),\s+(\d{4})\s*\n\s*###\s+([^\n]+)\s*\n\s*([^\n]*?)\s*\n\s*(Canceled|Details|Results|Rain Out|Postponed)?/g
    )
  );

  return rows.map((match) => ({
    source: 'MyRacePass',
    event: match[4].replace(/^"|"$/g, '').trim(),
    date: formatIsoDate(match[3], match[1], match[2]),
    dateLabel: `${match[1]} ${match[2]}, ${match[3]}`,
    support: match[5]?.trim() || null,
    status: match[6]?.trim() || 'Details',
    sourceUrl: SOURCES.myRacePassSchedule
  }));
}

function parseMyRacePassTrackSummary(text) {
  const rows = Array.from(
    text.matchAll(
      /(?:Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday),\s+([A-Za-z]+)\s+(\d{1,2}),\s+(\d{4})\s*\n\s*###\s+([^\n]+)\s*\n\s*([^\n]*?)\s*\n\s*(Details|Results|Canceled|Rain Out|Postponed)?/g
    )
  );

  const events = rows.map((match) => ({
    source: 'MyRacePass',
    event: match[4].trim(),
    date: formatIsoDate(match[3], match[1], match[2]),
    dateLabel: `${match[1]} ${match[2]}, ${match[3]}`,
    support: match[5]?.trim() || null,
    status: match[6]?.trim() || 'Details',
    sourceUrl: SOURCES.myRacePassTrack
  }));

  return {
    events,
    nextEvent: events.find((event) => event.status === 'Details') ?? null
  };
}

function chooseNextEvent(events) {
  const today = new Date();
  const todayIso = new Date(
    Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  )
    .toISOString()
    .slice(0, 10);

  return (
    events
      .filter((event) => event.date && event.date >= todayIso && event.status !== 'Canceled')
      .sort((a, b) => a.date.localeCompare(b.date))[0] ?? null
  );
}

function chooseLatestEvent(events) {
  return (
    events
      .filter((event) => event.date)
      .sort((a, b) => b.date.localeCompare(a.date))[0] ?? null
  );
}

function extractEventId(url) {
  return url.match(/\/events\/(\d+)/)?.[1] ?? null;
}

async function resolveEventId(event) {
  if (!event) {
    return null;
  }

  const queries = [
    `site:myracepass.com/events "${TRACK_NAME}" "${event.event}"`,
    `site:app.myracepass.com/events "${TRACK_NAME}" "${event.event}"`,
    `site:myracepass.com/events "${TRACK_NAME}" "${toDisplayDate(event.date) ?? event.date}"`
  ];

  for (const query of queries) {
    const urls = await searchWeb(query);
    const id = urls.map((url) => extractEventId(url)).find(Boolean);

    if (id) {
      return id;
    }
  }

  return null;
}

function parseEventTimesFromText(text) {
  const labels = [
    ['actualStartTime', [/Start Time\s*[:—-]?\s*([0-9: ]+[APMapm]{2})/i, /General Admission\s*[:—-]?\s*([0-9: ]+[APMapm]{2})/i]],
    ['pitGateTime', [/Pit Gates?(?: Open)?\s*[:—-]?\s*([0-9: ]+[APMapm]{2})/i, /Pits Open\s*[:—-]?\s*([0-9: ]+[APMapm]{2})/i]],
    ['driverMeeting', [/Driver(?:'s)? Meeting\s*[:—-]?\s*([0-9: ]+[APMapm]{2})/i, /Driver Check[- ]?In\s*[:—-]?\s*([0-9: ]+[APMapm]{2})/i]],
    ['hotLaps', [/Hot Laps?\s*[:—-]?\s*([0-9: ]+[APMapm]{2})/i, /Engine Heat\s*[:—-]?\s*([0-9: ]+[APMapm]{2})/i]],
    ['heatRaces', [/Heat Races?\s*[:—-]?\s*([0-9: ]+[APMapm]{2})/i, /Heat\s+\d+\s*[:—-]?\s*([0-9: ]+[APMapm]{2})/i]],
    ['featureRace', [/Feature\s*[:—-]?\s*([0-9: ]+[APMapm]{2})/i, /Racing(?: to Follow Hot Laps)?\s*[:—-]?\s*([0-9: ]+[APMapm]{2})/i]]
  ];

  return labels.reduce((result, [key, patterns]) => {
    const match = patterns.map((pattern) => text.match(pattern)).find(Boolean);

    if (match?.[1]) {
      result[key] = match[1].trim().replace(/\s+/g, ' ');
    }

    return result;
  }, {});
}

function parseMyRacePassEntries(text) {
  const lines = text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const entries = [];
  let currentClass = null;

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];

    if (line.startsWith('## ')) {
      currentClass = line.replace(/^##\s+/, '').trim();
      continue;
    }

    if (!currentClass || !line.startsWith('### ')) {
      continue;
    }

    const name = line.replace(/^###\s+/, '').trim();
    const next = lines[index + 1];

    if (!next?.startsWith('### ')) {
      continue;
    }

    const number = next.replace(/^###\s+/, '').trim();

    if (!name || !number || /^\d+\s+entries$/i.test(currentClass)) {
      continue;
    }

    if (/^[A-Za-z]/.test(number)) {
      continue;
    }

    entries.push({
      name,
      number: number.startsWith('#') ? number : `#${number}`,
      class: currentClass,
      heatAssignment: null,
      startingSpot: null,
      currentPosition: null,
      finishPosition: null
    });
  }

  return dedupeBy(entries, (entry) => `${slugify(entry.name)}-${entry.number}`);
}

function parseMyRacePassRaces(text) {
  const sections = Array.from(
    text.matchAll(
      /##\s*([^\n]+)\n[\s\S]*?Finish\s+\|\s+Start\s+\|\s+#\s+\|\s+Competitor\s+\|\s+\+\/-[\s\S]*?(?=\n##\s+|$)/g
    )
  );

  return sections.flatMap((match) => {
    const section = match[0];
    const label = match[1].replace(/\s+/g, ' ').trim();
    const heatAssignment = Number(label.match(/Heat\s+(\d+)/i)?.[1] ?? '') || null;

    return Array.from(
      section.matchAll(
        /\n\s*([0-9A-Z\- ]+)\s*\|\s*([0-9A-Z\-]+)\s*\|\s*([A-Za-z0-9#\-]+)\s*\|\s*\|\s*([^\n|]+?)\s*\|/g
      )
    ).map((row) => ({
      name: row[4].trim(),
      number: row[3].startsWith('#') ? row[3].trim() : `#${row[3].trim()}`,
      class: null,
      heatAssignment,
      startingSpot: /^\d+$/.test(row[2].trim()) ? Number(row[2].trim()) : null,
      currentPosition: /^\d+$/.test(row[1].trim()) ? Number(row[1].trim()) : null,
      finishPosition: /^\d+$/.test(row[1].trim()) ? Number(row[1].trim()) : null
    }));
  });
}

function mergeDriverData(entries, races, liveDrivers) {
  const merged = new Map();

  const upsert = (driver) => {
    const key = `${slugify(driver.name)}-${(driver.number ?? '').replace('#', '')}`;
    const existing = merged.get(key) ?? {
      name: driver.name,
      number: driver.number ?? null,
      class: null,
      heatAssignment: null,
      startingSpot: null,
      currentPosition: null,
      finishPosition: null
    };

    merged.set(key, {
      ...existing,
      ...Object.fromEntries(
        Object.entries(driver).filter(([, value]) => value !== null && value !== undefined && value !== '')
      )
    });
  };

  entries.forEach(upsert);
  races.forEach(upsert);
  liveDrivers.forEach((driver) =>
    upsert({
      name: driver.name,
      number: driver.number,
      currentPosition: driver.pos
    })
  );

  return Array.from(merged.values()).sort((a, b) => {
    const aPos = a.currentPosition ?? a.startingSpot ?? Number.MAX_SAFE_INTEGER;
    const bPos = b.currentPosition ?? b.startingSpot ?? Number.MAX_SAFE_INTEGER;
    return aPos - bPos || a.name.localeCompare(b.name);
  });
}

function parseRaceMonitorList(text) {
  const block = text.match(/### Current Races([\s\S]*?)### Upcoming Races/)?.[1] ?? '';
  const lines = block
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .filter((line) => !/^Image|^Live$/.test(line));

  const races = [];

  for (let index = 1; index < lines.length; index += 1) {
    if (lines[index].startsWith('@ ')) {
      races.push({
        event: lines[index - 1].trim(),
        track: lines[index].replace(/^@\s+/, '').trim()
      });
    }
  }

  return races;
}

function parseRaceMonitorRacePage(text) {
  const eventMatch = text.match(/##\s+([^\n]+)\s*\n\s*@\s*([^\n]+)/);
  const statusMatch = text.match(/\b(GREEN FLAG|YELLOW FLAG|RED FLAG|CAUTION|CHECKERED FLAG|FINAL RESULTS?)\b/i);
  const lapMatch =
    text.match(/\bLap\s+(\d+)\s*(?:of|\/)\s*(\d+)\b/i) ??
    text.match(/\b(\d+)\s*\/\s*(\d+)\s*Laps?\b/i);

  const drivers = Array.from(
    text.matchAll(/\n\s*(\d+)\s*\|\s*(#[A-Za-z0-9\-]+)\s+([^\n|]+?)\s{2,}/g)
  ).map((match) => ({
    pos: Number(match[1]),
    number: match[2].trim(),
    name: match[3].trim()
  }));

  return {
    event: eventMatch?.[1]?.trim() ?? null,
    track: eventMatch?.[2]?.trim() ?? null,
    status: statusMatch?.[1]?.toUpperCase() ?? null,
    lap: lapMatch?.[1] ? Number(lapMatch[1]) : null,
    totalLaps: lapMatch?.[2] ? Number(lapMatch[2]) : null,
    drivers
  };
}

async function getRaceMonitorRacePage(trackName) {
  const urls = await searchWeb(`site:race-monitor.com/live/Race "${trackName}"`);

  for (const url of urls) {
    try {
      const text = await fetchMirrorText(url);

      if (!text.toLowerCase().includes(trackName.toLowerCase())) {
        continue;
      }

      return {
        url,
        ...parseRaceMonitorRacePage(text)
      };
    } catch {
      continue;
    }
  }

  return null;
}

function parseOfficialResults(text) {
  const article = text.match(/##\s+([^\n]+RESULTS[^\n]*)[\s\S]*?(?=\n##\s+|$)/i);
  if (!article) {
    return null;
  }

  const title = article[1].trim();
  const body = article[0];
  const drivers = Array.from(
    body.matchAll(/\b(\d+)\.\s+\(([^)]+)\)\s+([^—\n-]+?)\s+[—-]\s+([^\n]+)/g)
  )
    .slice(0, 10)
    .map((match) => ({
      pos: Number(match[1]),
      number: `#${match[2].trim()}`,
      name: match[3].trim()
    }));

  return {
    event: title.replace(/\s+RESULTS.*$/i, '').trim(),
    status: 'FINAL RESULTS',
    drivers
  };
}

async function getEventContext(event) {
  if (!event) {
    return { scheduleDetails: {}, entries: [], races: [] };
  }

  const eventId = await resolveEventId(event);
  if (!eventId) {
    return { scheduleDetails: {}, entries: [], races: [] };
  }

  const eventUrl = `https://www.myracepass.com/events/${eventId}`;
  const entriesUrl = `https://app.myracepass.com/events/${eventId}/entries`;
  const racesUrl = `https://app.myracepass.com/events/${eventId}/races`;

  const [eventPage, entriesPage, racesPage] = await Promise.allSettled([
    fetchMirrorText(eventUrl),
    fetchMirrorText(entriesUrl),
    fetchMirrorText(racesUrl)
  ]);

  return {
    scheduleDetails:
      eventPage.status === 'fulfilled' ? parseEventTimesFromText(eventPage.value) : {},
    entries: entriesPage.status === 'fulfilled' ? parseMyRacePassEntries(entriesPage.value) : [],
    races: racesPage.status === 'fulfilled' ? parseMyRacePassRaces(racesPage.value) : [],
    sourceUrls: {
      event: eventUrl,
      entries: entriesUrl,
      races: racesUrl
    }
  };
}

function buildScheduleItems(details) {
  return [
    ['Pit Gates', details.pitGateTime],
    ['Driver Meeting', details.driverMeeting],
    ['Hot Laps', details.hotLaps],
    ['Heat Races', details.heatRaces],
    ['Feature', details.featureRace]
  ]
    .filter(([, value]) => Boolean(value))
    .map(([label, value]) => `${label} — ${value}`);
}

export async function getPennsboroSchedule() {
  const [officialText, myRacePassText, trackText] = await Promise.allSettled([
    fetchMirrorText(SOURCES.officialSchedule),
    fetchMirrorText(SOURCES.myRacePassSchedule),
    fetchMirrorText(SOURCES.myRacePassAppTrack)
  ]);

  const officialEvents =
    officialText.status === 'fulfilled' ? parseOfficialSchedule(officialText.value) : [];
  const myRacePassEvents =
    myRacePassText.status === 'fulfilled' ? parseMyRacePassSchedule(myRacePassText.value) : [];
  const trackSummary =
    trackText.status === 'fulfilled'
      ? parseMyRacePassTrackSummary(trackText.value)
      : { events: [], nextEvent: null };

  const events = dedupeBy(
    [...officialEvents, ...myRacePassEvents, ...trackSummary.events].filter(
      (event) => event.event && event.date
    ),
    (event) => `${event.date}-${slugify(event.event)}`
  ).sort((a, b) => a.date.localeCompare(b.date));

  return {
    events,
    nextEvent: chooseNextEvent(events) ?? trackSummary.nextEvent,
    latestEvent: chooseLatestEvent(events)
  };
}

export async function getLiveTiming() {
  const [liveText, resultsText] = await Promise.allSettled([
    fetchMirrorText(SOURCES.raceMonitorLive),
    fetchMirrorText(SOURCES.officialResults)
  ]);

  const currentRaces = liveText.status === 'fulfilled' ? parseRaceMonitorList(liveText.value) : [];
  const pennsboroRace = currentRaces.find((race) =>
    race.track.toLowerCase().includes(TRACK_NAME.toLowerCase())
  );

  if (pennsboroRace) {
    const racePage = await getRaceMonitorRacePage(TRACK_NAME);

    return {
      isLive: true,
      event: racePage?.event ?? pennsboroRace.event,
      status: racePage?.status ?? 'LIVE',
      lap: racePage?.lap ?? null,
      totalLaps: racePage?.totalLaps ?? null,
      drivers: racePage?.drivers ?? [],
      sourceUrl: racePage?.url ?? SOURCES.raceMonitorLive
    };
  }

  const latestResults =
    resultsText.status === 'fulfilled' ? parseOfficialResults(resultsText.value) : null;

  return {
    isLive: false,
    event: latestResults?.event ?? null,
    status: latestResults?.status ?? 'NO LIVE RACE',
    lap: null,
    totalLaps: null,
    drivers: latestResults?.drivers ?? [],
    sourceUrl: latestResults ? SOURCES.officialResults : SOURCES.raceMonitorLive
  };
}

export async function getDriverLineup() {
  const [scheduleData, liveTiming] = await Promise.all([getPennsboroSchedule(), getLiveTiming()]);
  const targetEvent = scheduleData.nextEvent ?? scheduleData.latestEvent;
  const context = await getEventContext(targetEvent);
  return mergeDriverData(context.entries, context.races, liveTiming.drivers);
}

export async function getTonightRace() {
  const [scheduleData, liveTiming] = await Promise.all([getPennsboroSchedule(), getLiveTiming()]);
  const targetEvent = scheduleData.nextEvent ?? scheduleData.latestEvent;
  const context = await getEventContext(targetEvent);
  const drivers = mergeDriverData(context.entries, context.races, liveTiming.drivers);
  const scheduleDetails = context.scheduleDetails;

  return {
    event: liveTiming.event ?? targetEvent?.event ?? null,
    date: targetEvent?.date ?? null,
    dateLabel: targetEvent?.date ? toDisplayDate(targetEvent.date) : null,
    time: scheduleDetails.actualStartTime ?? null,
    actualStartTime: scheduleDetails.actualStartTime ?? null,
    pitGateTime: scheduleDetails.pitGateTime ?? null,
    driverMeeting: scheduleDetails.driverMeeting ?? null,
    hotLaps: scheduleDetails.hotLaps ?? null,
    heatRaces: scheduleDetails.heatRaces ?? null,
    featureRace: scheduleDetails.featureRace ?? null,
    status: liveTiming.status,
    statusTone: getStatusTone(liveTiming.status),
    lap: liveTiming.lap,
    totalLaps: liveTiming.totalLaps,
    drivers,
    currentRunningOrder: liveTiming.drivers,
    finalResults: liveTiming.status === 'FINAL RESULTS' ? liveTiming.drivers : [],
    schedule: buildScheduleItems(scheduleDetails),
    scheduleDetails,
    isLive: liveTiming.isLive,
    nextEvent: scheduleData.nextEvent,
    latestEvent: scheduleData.latestEvent,
    sourceUrls: {
      officialSchedule: SOURCES.officialSchedule,
      myRacePassSchedule: SOURCES.myRacePassSchedule,
      raceMonitor: liveTiming.sourceUrl,
      event: context.sourceUrls?.event ?? null,
      entries: context.sourceUrls?.entries ?? null,
      races: context.sourceUrls?.races ?? null
    },
    lastUpdated: new Date().toISOString()
  };
}
