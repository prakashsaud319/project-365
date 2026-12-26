import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  validateNominatim, validateForecast, validateArchive,
  validateElevation, appElevationParse, validateOverpass, countOverpassContext,
} from './validators.mjs';

test('nominatim: valid first result passes', () => {
  const j = [{ lat: '28.9630', lon: '80.1820', display_name: 'Mahendranagar, Kanchanpur, Nepal' }];
  assert.equal(validateNominatim(j).ok, true);
});

test('nominatim: empty / malformed fail', () => {
  assert.equal(validateNominatim([]).ok, false);
  assert.equal(validateNominatim({}).ok, false);
  assert.equal(validateNominatim([{ lat: 'x', lon: '80.1', display_name: 'A' }]).ok, false);
});

test('forecast: aligned current + 7-day daily passes', () => {
  const day = Array.from({ length: 7 }, (_, i) => i);
  const j = {
    current: { temperature_2m: 20, relative_humidity_2m: 50, precipitation: 0,
      wind_speed_10m: 5, wind_direction_10m: 180, cloud_cover: 10, shortwave_radiation: 300 },
    daily: { time: day.map(String), temperature_2m_max: day, temperature_2m_min: day,
      precipitation_sum: day, wind_speed_10m_max: day },
  };
  assert.equal(validateForecast(j).ok, true);
});

test('forecast: misaligned daily arrays fail', () => {
  const j = { current: {}, daily: { time: ['a', 'b'], temperature_2m_max: [1] } };
  const r = validateForecast(j);
  assert.equal(r.ok, false);
  assert.ok(r.errors.length >= 3);
});

test('archive: all daily vars aligned passes, missing var fails', () => {
  const vars = ['temperature_2m_max', 'temperature_2m_min', 'temperature_2m_mean',
    'precipitation_sum', 'wind_speed_10m_max', 'wind_direction_10m_dominant',
    'shortwave_radiation_sum'];
  const daily = { time: ['2025-01-01', '2025-01-02'] };
  for (const v of vars) daily[v] = [1, 2];
  assert.equal(validateArchive({ daily }).ok, true);
  delete daily.shortwave_radiation_sum;
  assert.equal(validateArchive({ daily }).ok, false);
});

test('elevation: real Open-Meteo shape {elevation:[...]} passes contract', () => {
  const j = { elevation: [210, 212, 208, 211, 209] };
  assert.equal(validateElevation(j, 5).ok, true);
  assert.equal(validateElevation(j, 4).ok, false);
  assert.equal(validateElevation({ elevation: [210, null] }, 2).ok, false);
});

test('elevation: app parser rejects the real response shape (known bug)', () => {
  // index.html wraps j.elevation in another array: [ [210,212,...] ],
  // length 1 < 5, so fetchElevation() always throws 'unexpected response'
  // even when the API succeeds. This test documents the bug; flip it
  // when the app parser is fixed to use j.elevation directly.
  const realShape = { elevation: [210, 212, 208, 211, 209] };
  assert.equal(appElevationParse(realShape), null);
});

test('overpass: elements counted by tags like the app', () => {
  const j = { elements: [
    { type: 'way', tags: { highway: 'primary' } },
    { type: 'way', tags: { building: 'yes' } },
    { type: 'node', tags: { amenity: 'school' } },
    { type: 'node', tags: { amenity: 'pharmacy' } },
    { type: 'way', tags: { natural: 'water' } },
    { type: 'way', tags: { landuse: 'forest' } },
    { type: 'way', tags: {} },
  ] };
  assert.equal(validateOverpass(j).ok, true);
  assert.deepEqual(countOverpassContext(j),
    { roads: 1, buildings: 1, amenities: 2, education: 1, health: 1,
      water: 1, green: 1, landuse: 1, total: 7 });
  assert.equal(validateOverpass({}).ok, false);
});
