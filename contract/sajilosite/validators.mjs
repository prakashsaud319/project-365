// Contract validators for the live APIs SajiloSite depends on.
// Each validator encodes exactly the fields index.html reads, so a
// provider response-shape change fails here before it fails silently
// in the browser. Validators return { ok, errors[] } and never throw
// on malformed input.

const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

function result(errors) {
  return { ok: errors.length === 0, errors };
}

// Nominatim /search?format=json&limit=1 — app reads res[0].lat/lon/display_name
export function validateNominatim(j) {
  const errors = [];
  if (!Array.isArray(j)) return result(['response is not an array']);
  if (j.length === 0) return result(['empty result array (place not found)']);
  const first = j[0];
  if (!Number.isFinite(parseFloat(first.lat))) errors.push('res[0].lat not parseable');
  if (!Number.isFinite(parseFloat(first.lon))) errors.push('res[0].lon not parseable');
  if (typeof first.display_name !== 'string' || !first.display_name)
    errors.push('res[0].display_name missing');
  return result(errors);
}

// Open-Meteo /v1/forecast — app reads current.* and daily arrays (7 days)
export function validateForecast(j) {
  const errors = [];
  if (!j || typeof j !== 'object') return result(['response is not an object']);
  const cur = j.current;
  if (!cur) errors.push('current missing');
  else {
    for (const k of ['temperature_2m', 'relative_humidity_2m', 'precipitation',
      'wind_speed_10m', 'wind_direction_10m', 'cloud_cover', 'shortwave_radiation'])
      if (!isNum(cur[k])) errors.push(`current.${k} not a finite number`);
  }
  const d = j.daily;
  if (!d || !Array.isArray(d.time)) errors.push('daily.time missing');
  else {
    if (d.time.length !== 7) errors.push(`daily.time length ${d.time.length}, expected 7`);
    for (const k of ['temperature_2m_max', 'temperature_2m_min',
      'precipitation_sum', 'wind_speed_10m_max']) {
      if (!Array.isArray(d[k])) errors.push(`daily.${k} missing`);
      else if (d[k].length !== d.time.length)
        errors.push(`daily.${k} length ${d[k].length} != daily.time length ${d.time.length}`);
    }
  }
  return result(errors);
}

// Open-Meteo Archive /v1/archive — app aggregates daily vars by month
export function validateArchive(j) {
  const errors = [];
  const d = j && j.daily;
  if (!d || !Array.isArray(d.time) || d.time.length === 0)
    return result(['daily.time missing or empty']);
  for (const k of ['temperature_2m_max', 'temperature_2m_min', 'temperature_2m_mean',
    'precipitation_sum', 'wind_speed_10m_max', 'wind_direction_10m_dominant',
    'shortwave_radiation_sum']) {
    if (!Array.isArray(d[k])) errors.push(`daily.${k} missing`);
    else if (d[k].length !== d.time.length)
      errors.push(`daily.${k} length ${d[k].length} != daily.time length ${d.time.length}`);
  }
  return result(errors);
}

// Open-Meteo /v1/elevation — real contract: { elevation: [n, n, ...] }
// one number per requested coordinate pair, in request order.
export function validateElevation(j, expectedPoints) {
  const errors = [];
  if (!j || !Array.isArray(j.elevation))
    return result(['elevation is not an array']);
  if (j.elevation.length !== expectedPoints)
    errors.push(`elevation length ${j.elevation.length}, expected ${expectedPoints}`);
  j.elevation.forEach((e, i) => {
    if (!isNum(e)) errors.push(`elevation[${i}] not a finite number`);
  });
  return result(errors);
}

// The elevation parsing currently in SajiloSite index.html fetchElevation():
//   const arr = Array.isArray(j) ? j : (j.elevation ? [j.elevation] : null);
//   if (!arr || arr.length < 5) throw new Error('unexpected response');
// Kept here verbatim so the contract test can prove how it behaves
// against the real response shape. Returns the parsed array or null
// where the app would throw.
export function appElevationParse(j) {
  const arr = Array.isArray(j) ? j : (j.elevation ? [j.elevation] : null);
  if (!arr || arr.length < 5) return null; // app throws 'unexpected response'
  return arr;
}

// Overpass interpreter — app counts j.elements by tags
export function validateOverpass(j) {
  const errors = [];
  if (!j || !Array.isArray(j.elements)) return result(['elements is not an array']);
  j.elements.forEach((e, i) => {
    if (!e || typeof e.type !== 'string') errors.push(`elements[${i}].type missing`);
  });
  return result(errors);
}

export function countOverpassContext(j) {
  const els = (j && j.elements) || [];
  const c = { roads: 0, buildings: 0, amenities: 0, education: 0, health: 0,
    water: 0, green: 0, landuse: 0, total: els.length };
  for (const e of els) {
    const t = e.tags || {};
    if (t.highway) c.roads++;
    if (t.building) c.buildings++;
    if (t.amenity) {
      c.amenities++;
      if (['school', 'college', 'university', 'kindergarten'].includes(t.amenity)) c.education++;
      if (['hospital', 'clinic', 'doctors', 'pharmacy'].includes(t.amenity)) c.health++;
    }
    if (t.natural === 'water' || t.waterway) c.water++;
    if (t.leisure || t.natural === 'wood' ||
      ['grass', 'forest', 'meadow', 'recreation_ground'].includes(t.landuse)) c.green++;
    if (t.landuse) c.landuse++;
  }
  return c;
}
