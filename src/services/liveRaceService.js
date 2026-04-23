const MIRROR_PREFIX = 'https://r.jina.ai/http://';
const TRACK_NAME = 'Pennsboro Speedway';

function toMirrorUrl(url) {
  return `${MIRROR_PREFIX}${url.replace(/^https?:\/\//, '')}`;
}

async function fetchMirrorText(url) {
  const response = await fetch(toMirrorUrl(url));

  if (!response.ok) {
    throw new Error(`Unable to fetch ${url}`);
  }

  return response.text();
}

async function searchWeb(query) {
  try {
    const text = await fetchMirrorText(
      `https://duckduckgo.com/html/?q=${encodeURIComponent(query)}`
    );

    return Array.from(text.matchAll(/https?:\/\/[^\s)<"]+/g), (match) => match[0])
      .filter((url) => !url.includes('duckduckgo.com'))
      .filter((url, index, list) => list.indexOf(url) === index);
  } catch {
    return [];
  }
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

function buildIsoDate(monthLabel, dayLabel, year = new Date().getFullYear()) {
  const monthIndex = parseMonthIndex(monthLabel);
  const day = Number(String(dayLabel).replace(/\D/g, ''));
  const date = new Date(year, monthIndex, day || 1);

  return date.toISOString().slice(0, 10);
}

function parseOfficialSchedule(text) {
  const matches = Array.from(
    text.matchAll(/([A-Za-z]{3,9}\s+\d{1,2}(?:-[A-Za-z]{3,9}\s+\d{1,2}|-\d{1,2})?)\s+\|\s+([^\n|]+)\s+\|\s+([^\n]+)/g)
  );

  return matches.map((match) => {
    const dateLabel = match[1].trim();
    const event = match[2].trim();
    const support = match[3].trim();
    const [startMonth, startDay] = dateLabel.split('-')[0].trim().split(/\s+/);

    return {
      event,
      track: TRACK_NAME,
      date: buildIsoDate(startMonth, startDay),
      dateLabel,
      support,
      classes: support
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
    };
  });
}

function parseMyRacePassSchedule(text) {
  const matches = Array.from(
    text.matchAll(
      /(?:Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday),\s+([A-Za-z]+)\s+(\d{1,2}),\s+(\d{4})[\s\S]*?###\s+("?[^"\n]+?"?(?:\s*-\s*\$?[\d,\.]+(?:\.\d+)?\s*to\s*Win)?)/g
    )
  );

  return matches.map((match) => ({
    event: match[4].replace(/^"|"$/g, '').trim(),
    track: TRACK_NAME,
    date: buildIsoDate(match[1], match[2], Number(match[3])),
    dateLabel: `${match[1]} ${match[2]}, ${match[3]}`
  }));
}

function parseResultDrivers(block) {
  const matches = Array.from(
    block.matchAll(/\b(\d+)\.\s+\((?:\d+|[A-Z]?\d+)\)\s+([^-–\n]+?)\s+[–-]\s+([^\n]+)/g)
  );

  return matches.map((match) => ({
    pos: Number(match[1]),
    name: match[2].trim(),
    gap: 'Final',
    detail: match[3].trim()
  }));
}

function parseOfficialResults(text) {
  const resultMatch = text.match(/##\s+([^\n]+RESULTS[^\n]*)[\s\S]*?(1\.\s+\([^)]+\)[\s\S]*?)(?=\n##\s+|$)/i);

  if (!resultMatch) {
    return null;
  }

  const eventLine = resultMatch[1].trim();
  const drivers = parseResultDrivers(resultMatch[2]).slice(0, 10);

  return {
    event: eventLine.replace(/\s+RESULTS.*$/i, '').trim(),
    track: TRACK_NAME,
    status: 'FINAL RESULTS',
    updates: [`Results posted — ${eventLine}`],
    drivers,
    leader: drivers[0]?.name ?? null
  };
}

function parseRaceMonitorEntries(text) {
  const entryMatches = Array.from(
    text.matchAll(
      /^\s*(\d+)\s+\|\s+(#[^\s]+)\s+([^\n]+?)\s{2,}(?:[^\n]*)$/gm
    )
  );

  return entryMatches.slice(0, 12).map((match, index) => ({
    pos: Number(match[1]),
    car: match[2].trim(),
    name: match[3].split('  ')[0].trim(),
    gap: index === 0 ? 'Leader' : 'Tracked'
  }));
}

async function getRaceMonitorSnapshot() {
  const urls = await searchWeb(`site:race-monitor.com "${TRACK_NAME}" "Race Monitor"`);
  const candidates = urls.filter((url) => url.includes('race-monitor.com')).slice(0, 5);

  for (const url of candidates) {
    try {
      const text = await fetchMirrorText(url);

      if (!text.toLowerCase().includes(TRACK_NAME.toLowerCase())) {
        continue;
      }

      const entries = parseRaceMonitorEntries(text);
      const titleMatch = text.match(/##\s+([^\n]+)\n\n@/);
      const sessionMatch = text.match(/###\s+([^\n]+)/);

      if (entries.length) {
        return {
          event: titleMatch?.[1]?.trim() ?? TRACK_NAME,
          session: sessionMatch?.[1]?.trim() ?? 'Live Timing',
          track: TRACK_NAME,
          status: /Live Timing/i.test(text) ? 'LIVE TIMING' : 'RESULTS',
          lap: null,
          totalLaps: null,
          leader: entries[0]?.name ?? null,
          drivers: entries.map((entry) => ({
            pos: entry.pos,
            name: entry.name,
            car: entry.car,
            gap: entry.gap
          })),
          updates: [`Race Monitor source — ${sessionMatch?.[1]?.trim() ?? 'Session detected'}`],
          sourceUrl: url
        };
      }
    } catch {
      continue;
    }
  }

  return null;
}

export async function getTonightRaceSchedule() {
  const [officialText, myRacePassText] = await Promise.allSettled([
    fetchMirrorText('https://pennsborospeedway.com/schedule/'),
    fetchMirrorText('https://www.myracepass.com/tracks/2312/schedule')
  ]);

  const officialEvents =
    officialText.status === 'fulfilled' ? parseOfficialSchedule(officialText.value) : [];
  const myRacePassEvents =
    myRacePassText.status === 'fulfilled' ? parseMyRacePassSchedule(myRacePassText.value) : [];

  const merged = [...officialEvents, ...myRacePassEvents]
    .filter((event) => event.event)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const now = new Date();
  const nextEvent =
    merged.find((event) => new Date(event.date).getTime() >= now.setHours(0, 0, 0, 0)) ??
    merged[0] ??
    null;

  return nextEvent;
}

export async function getDriverLineup() {
  const snapshot = await getRaceMonitorSnapshot();
  return snapshot?.drivers ?? [];
}

export async function getRaceResults() {
  try {
    const text = await fetchMirrorText('https://pennsborospeedway.com/');
    const officialResults = parseOfficialResults(text);

    if (officialResults) {
      return officialResults;
    }
  } catch {
    // ignore and continue to community sources
  }

  const redditUrls = await searchWeb(`site:reddit.com "${TRACK_NAME}" race results`);

  for (const url of redditUrls.slice(0, 3)) {
    try {
      const text = await fetchMirrorText(url);
      const lines = text
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 20);

      if (lines.length >= 3) {
        return {
          event: TRACK_NAME,
          track: TRACK_NAME,
          status: 'COMMUNITY RESULTS',
          updates: lines.slice(0, 4),
          drivers: []
        };
      }
    } catch {
      continue;
    }
  }

  return null;
}

export async function getLiveRaceData() {
  const [schedule, snapshot, results] = await Promise.all([
    getTonightRaceSchedule(),
    getRaceMonitorSnapshot(),
    getRaceResults()
  ]);

  if (snapshot && snapshot.status === 'LIVE TIMING') {
    return {
      event: snapshot.event,
      track: snapshot.track,
      date: schedule?.date ?? null,
      time: schedule?.time ?? null,
      purse: schedule?.purse ?? null,
      classes: schedule?.classes ?? [],
      status: snapshot.status,
      lap: snapshot.lap,
      totalLaps: snapshot.totalLaps,
      leader: snapshot.leader,
      drivers: snapshot.drivers,
      updates: snapshot.updates,
      nextEvent: schedule,
      results,
      isLive: true,
      sourceUrl: snapshot.sourceUrl ?? null,
      heats: [],
      lastUpdated: new Date().toISOString()
    };
  }

  return {
    event: schedule?.event ?? results?.event ?? null,
    track: TRACK_NAME,
    date: schedule?.date ?? null,
    time: schedule?.time ?? null,
    purse: schedule?.purse ?? null,
    classes: schedule?.classes ?? [],
    status: results?.status ?? 'NO RACE CURRENTLY LIVE',
    lap: null,
    totalLaps: null,
    leader: results?.leader ?? null,
    drivers: results?.drivers ?? [],
    updates:
      results?.updates ??
      (schedule
        ? [`No race currently live at ${TRACK_NAME}`, `Next event — ${schedule.event}`]
        : [`No race currently live at ${TRACK_NAME}`]),
    nextEvent: schedule,
    results,
    isLive: false,
    sourceUrl: null,
    heats: [],
    lastUpdated: new Date().toISOString()
  };
}
