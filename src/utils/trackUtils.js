const OVERPASS_API_URL = 'https://overpass-api.de/api/interpreter';
const SVG_WIDTH = 500;
const SVG_HEIGHT = 300;
const SVG_PADDING = 30;

function buildOverpassQuery(trackName, location) {
  const escapedName = String(trackName ?? '').replace(/"/g, '\\"');
  const { lat, lng } = location;

  return `
[out:json][timeout:25];
(
  way(around:700,${lat},${lng})["leisure"="track"];
  relation(around:700,${lat},${lng})["leisure"="track"];
  way(around:700,${lat},${lng})["sport"~"motorsport|karting"];
  relation(around:700,${lat},${lng})["sport"~"motorsport|karting"];
  way(around:700,${lat},${lng})["name"~"${escapedName}",i];
  relation(around:700,${lat},${lng})["name"~"${escapedName}",i];
  way(around:500,${lat},${lng})["highway"];
  way(around:500,${lat},${lng})["service"];
);
out geom tags;
  `.trim();
}

function getGeometryCenter(geometry) {
  const totals = geometry.reduce(
    (accumulator, point) => ({
      lat: accumulator.lat + point.lat,
      lng: accumulator.lng + point.lon
    }),
    { lat: 0, lng: 0 }
  );

  return {
    lat: totals.lat / geometry.length,
    lng: totals.lng / geometry.length
  };
}

function getClosedDistanceScore(firstPoint, lastPoint) {
  return Math.hypot(firstPoint.lat - lastPoint.lat, firstPoint.lon - lastPoint.lon);
}

function scoreElement(element, trackName, location) {
  const geometry = element.geometry ?? [];

  if (geometry.length < 4) {
    return -Infinity;
  }

  const tags = element.tags ?? {};
  const center = getGeometryCenter(geometry);
  const distanceFromTarget = Math.hypot(center.lat - location.lat, center.lng - location.lng);
  const loopDistance = getClosedDistanceScore(geometry[0], geometry[geometry.length - 1]);
  const hasTrackTags = tags.leisure === 'track' || /motorsport|karting/i.test(tags.sport ?? '');
  const nameMatch =
    typeof tags.name === 'string' &&
    tags.name.toLowerCase().includes(String(trackName ?? '').toLowerCase());

  let score = geometry.length;

  if (hasTrackTags) {
    score += 1200;
  }

  if (nameMatch) {
    score += 900;
  }

  if (loopDistance < 0.0025) {
    score += 550;
  }

  score -= distanceFromTarget * 8000;

  return score;
}

export async function fetchTrackGeometry({ trackName, location, signal }) {
  const query = buildOverpassQuery(trackName, location);
  const response = await fetch(OVERPASS_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
    },
    body: `data=${encodeURIComponent(query)}`,
    signal
  });

  if (!response.ok) {
    throw new Error(`Overpass request failed with status ${response.status}`);
  }

  const data = await response.json();
  const elements = Array.isArray(data.elements) ? data.elements : [];

  const bestMatch = elements
    .filter((element) => Array.isArray(element.geometry) && element.geometry.length >= 4)
    .map((element) => ({
      element,
      score: scoreElement(element, trackName, location)
    }))
    .sort((a, b) => b.score - a.score)[0];

  return bestMatch?.element?.geometry ?? null;
}

export function buildSvgPathFromGeometry(geometry) {
  if (!Array.isArray(geometry) || geometry.length < 2) {
    return buildDefaultOvalPath();
  }

  const longitudes = geometry.map((point) => point.lon);
  const latitudes = geometry.map((point) => point.lat);
  const minLon = Math.min(...longitudes);
  const maxLon = Math.max(...longitudes);
  const minLat = Math.min(...latitudes);
  const maxLat = Math.max(...latitudes);
  const width = Math.max(maxLon - minLon, 0.000001);
  const height = Math.max(maxLat - minLat, 0.000001);
  const scale = Math.min(
    (SVG_WIDTH - SVG_PADDING * 2) / width,
    (SVG_HEIGHT - SVG_PADDING * 2) / height
  );

  const points = geometry.map((point, index) => {
    const x = SVG_PADDING + (point.lon - minLon) * scale;
    const y = SVG_HEIGHT - SVG_PADDING - (point.lat - minLat) * scale;
    const prefix = index === 0 ? 'M' : 'L';
    return `${prefix}${x.toFixed(2)} ${y.toFixed(2)}`;
  });

  const firstPoint = geometry[0];
  const lastPoint = geometry[geometry.length - 1];
  const shouldClose =
    getClosedDistanceScore(firstPoint, lastPoint) < Math.max(width, height) * 0.08;

  return `${points.join(' ')}${shouldClose ? ' Z' : ''}`;
}

export function buildDefaultOvalPath() {
  return 'M110 150 C110 102 180 72 250 72 C320 72 390 102 390 150 C390 198 320 228 250 228 C180 228 110 198 110 150 Z';
}

export function buildMapPreviewUrl(location) {
  const delta = 0.02;
  const minLng = location.lng - delta;
  const minLat = location.lat - delta;
  const maxLng = location.lng + delta;
  const maxLat = location.lat + delta;

  return `https://www.openstreetmap.org/export/embed.html?bbox=${minLng}%2C${minLat}%2C${maxLng}%2C${maxLat}&layer=mapnik&marker=${location.lat}%2C${location.lng}`;
}
