// Live contract check for SajiloSite's external APIs.
// Run manually:  node contract/sajilosite/live-check.mjs
// Deliberately NOT part of CI: public Nominatim/Overpass are
// rate-limited and a provider outage must not redden every push.
// Site: Mahendranagar, Kanchanpur (28.963, 80.182) — SajiloSite's home ground.
import {
  validateNominatim, validateForecast, validateArchive,
  validateElevation, appElevationParse, validateOverpass, countOverpassContext,
} from './validators.mjs';

const LAT = 28.963, LNG = 80.182;
const UA = { 'User-Agent': 'project-365-contract-check (github.com/prakashsaud319/project-365)' };

async function getJSON(name, url, opts = {}, timeoutMs = 30000) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), timeoutMs);
  const started = Date.now();
  try {
    const r = await fetch(url, { ...opts, headers: { ...UA, ...(opts.headers || {}) }, signal: ctl.signal });
    const ms = Date.now() - started;
    if (!r.ok) return { name, ok: false, detail: `HTTP ${r.status} (${ms} ms)` };
    return { name, ok: true, ms, json: await r.json() };
  } catch (e) {
    return { name, ok: false, detail: `${e.name}: ${e.message} (${Date.now() - started} ms)` };
  } finally {
    clearTimeout(t);
  }
}

const checks = [];

// 1. Nominatim place search (app: limit=1)
{
  const r = await getJSON('Nominatim search',
    'https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' +
    encodeURIComponent('Mahendranagar, Kanchanpur, Nepal'));
  if (!r.ok) checks.push(r);
  else {
    const v = validateNominatim(r.json);
    checks.push({ name: r.name, ok: v.ok, ms: r.ms,
      detail: v.ok ? `${r.json[0].display_name} @ ${r.json[0].lat},${r.json[0].lon}` : v.errors.join('; ') });
  }
}

// 2. Open-Meteo forecast (exact query string the app builds)
{
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LNG}` +
    '&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,' +
    'wind_direction_10m,cloud_cover,shortwave_radiation' +
    '&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max' +
    '&forecast_days=7&timezone=auto';
  const r = await getJSON('Open-Meteo forecast', url);
  if (!r.ok) checks.push(r);
  else {
    const v = validateForecast(r.json);
    checks.push({ name: r.name, ok: v.ok, ms: r.ms,
      detail: v.ok ? `current ${r.json.current.temperature_2m}°C, tz ${r.json.timezone}, 7 daily rows aligned`
                   : v.errors.join('; ') });
  }
}

// 3. Open-Meteo archive (one recent full month, exact daily vars the app requests)
{
  const url = `https://archive-api.open-meteo.com/v1/archive?latitude=${LAT}&longitude=${LNG}` +
    '&start_date=2025-01-01&end_date=2025-01-31' +
    '&daily=temperature_2m_max,temperature_2m_min,temperature_2m_mean,precipitation_sum,' +
    'wind_speed_10m_max,wind_direction_10m_dominant,shortwave_radiation_sum&timezone=auto';
  const r = await getJSON('Open-Meteo archive', url);
  if (!r.ok) checks.push(r);
  else {
    const v = validateArchive(r.json);
    checks.push({ name: r.name, ok: v.ok, ms: r.ms,
      detail: v.ok ? `${r.json.daily.time.length} daily rows, all 7 vars aligned` : v.errors.join('; ') });
  }
}

// 4. Open-Meteo elevation (app's 5-point cross: centre/N/S/E/W, ±0.0009°)
{
  const off = 0.0009;
  const lats = [LAT, LAT + off, LAT - off, LAT, LAT];
  const lngs = [LNG, LNG, LNG, LNG + off, LNG - off];
  const url = `https://api.open-meteo.com/v1/elevation?latitude=${lats.join(',')}&longitude=${lngs.join(',')}`;
  const r = await getJSON('Open-Meteo elevation', url);
  if (!r.ok) checks.push(r);
  else {
    const v = validateElevation(r.json, 5);
    const appArr = appElevationParse(r.json);
    checks.push({ name: r.name, ok: v.ok, ms: r.ms,
      detail: v.ok
        ? `elevations ${r.json.elevation.join(', ')} m; app parser result: ` +
          (appArr ? 'accepted' : 'REJECTED (known bug — app wraps j.elevation in another array)')
        : v.errors.join('; ') });
  }
}

// 5. Overpass context (app's exact QL, radius 500 m)
{
  const radius = 500;
  const q = '[out:json][timeout:25];(' +
    `way["highway"](around:${radius},${LAT},${LNG});` +
    `way["building"](around:${radius},${LAT},${LNG});` +
    `node["amenity"](around:${radius},${LAT},${LNG});` +
    `way["natural"="water"](around:${radius},${LAT},${LNG});` +
    `relation["natural"="water"](around:${radius},${LAT},${LNG});` +
    `way["waterway"](around:${radius},${LAT},${LNG});` +
    `way["leisure"~"park|garden|nature_reserve"](around:${radius},${LAT},${LNG});` +
    `way["landuse"~"grass|forest|meadow|recreation_ground"](around:${radius},${LAT},${LNG});` +
    `way["natural"="wood"](around:${radius},${LAT},${LNG});` +
    `way["landuse"](around:${radius},${LAT},${LNG}););out tags;`;
  const r = await getJSON('Overpass context', 'https://overpass-api.de/api/interpreter',
    { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'data=' + encodeURIComponent(q) }, 40000);
  if (!r.ok) checks.push(r);
  else {
    const v = validateOverpass(r.json);
    const c = countOverpassContext(r.json);
    checks.push({ name: r.name, ok: v.ok, ms: r.ms,
      detail: v.ok ? `${c.total} elements — roads ${c.roads}, buildings ${c.buildings}, ` +
                     `amenities ${c.amenities} (edu ${c.education}, health ${c.health}), ` +
                     `water ${c.water}, green ${c.green}, landuse ${c.landuse}`
                   : v.errors.join('; ') });
  }
}

// 6. Live site itself
{
  const started = Date.now();
  try {
    const r = await fetch('https://sajilosite.vercel.app/', { headers: UA });
    const body = await r.text();
    checks.push({ name: 'Live site sajilosite.vercel.app', ok: r.ok, ms: Date.now() - started,
      detail: `HTTP ${r.status}, ${body.length} bytes, title present: ${/<title>/i.test(body)}` });
  } catch (e) {
    checks.push({ name: 'Live site sajilosite.vercel.app', ok: false, detail: `${e.name}: ${e.message}` });
  }
}

console.log(`SajiloSite live API contract check — ${new Date().toISOString()} — site ${LAT},${LNG}`);
let failed = 0;
for (const c of checks) {
  if (!c.ok) failed++;
  console.log(`${c.ok ? 'PASS' : 'FAIL'}  ${c.name}${c.ms ? ` (${c.ms} ms)` : ''} — ${c.detail || ''}`);
}
console.log(failed === 0 ? 'All contracts hold.' : `${failed} check(s) failed.`);
process.exit(failed === 0 ? 0 : 1);
