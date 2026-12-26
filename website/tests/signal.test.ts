// The Signal lab draws a synthetic ECG and runs filter -> detect -> score on
// it, at build time and again in the browser; the numbers it prints come
// from these functions.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  analyse, beat, DEFAULT_SEED, detect, donut, filter, filterLabel, FS, match, mix, movingAverage, plotPoint,
  readout, record, rhythm, rng, SECONDS, smoothingWidth, tracePath,
} from '../src/lib/signal.ts';

test('the same seed draws the same numbers, in [0, 1)', () => {
  const a = rng(7);
  const b = rng(7);
  const c = rng(8);
  const first = Array.from({ length: 50 }, () => a());
  assert.deepEqual(first, Array.from({ length: 50 }, () => b()));
  assert.notDeepEqual(first, Array.from({ length: 50 }, () => c()));
  assert.ok(first.every((v) => v >= 0 && v < 1));
});

test('a beat peaks at the R wave', () => {
  assert.ok(beat(0) > 0.9);
  assert.ok(Math.abs(beat(-0.4)) < 1e-6 && Math.abs(beat(0.5)) < 1e-6);
});

test('a recording is the same for the same seed and has the stated length', () => {
  const a = record();
  const b = record(DEFAULT_SEED);
  assert.equal(a.clean.length, FS * SECONDS);
  assert.deepEqual(a.clean, b.clean);
  assert.deepEqual(a.beats, b.beats);
  assert.ok(a.beats.length >= 8 && a.beats.length <= 15);
  assert.ok(a.beats.every((t, i) => i === 0 || t > a.beats[i - 1]));
});

test('more noise moves the raw trace further from the clean one', () => {
  const rec = record();
  const distance = (level: number) => mix(rec, level).reduce((s, v, i) => s + Math.abs(v - rec.clean[i]), 0);
  assert.ok(distance(0) < distance(0.5) && distance(0.5) < distance(1));
});

test('moving average: a constant stays, the window shrinks at the edges', () => {
  assert.deepEqual([...movingAverage(Float64Array.of(2, 2, 2, 2), 3)], [2, 2, 2, 2]);
  assert.deepEqual([...movingAverage(Float64Array.of(0, 3, 6, 9), 3)], [1.5, 3, 6, 7.5]);
});

test('filter step 0 returns a copy, higher steps remove the baseline', () => {
  const raw = Float64Array.of(1, 2, 3);
  const same = filter(raw, FS, 0);
  assert.deepEqual(same, raw);
  assert.notEqual(same, raw);
  const flat = filter(new Float64Array(500).fill(5), FS, 3);
  assert.ok(flat.every((v) => Math.abs(v) < 1e-9));
  assert.deepEqual([1, 2, 3, 4, 5].map(smoothingWidth), [3, 5, 7, 9, 11]);
});

test('every true beat of a clean recording is detected, with nothing extra', () => {
  const rec = record();
  const found = detect(rec.clean, rec.fs);
  const { hit, caught } = match(found, rec.beats);
  assert.equal(found.length, rec.beats.length);
  assert.ok(hit.every(Boolean) && caught.every(Boolean));
});

test('match pairs one to one within the tolerance', () => {
  const { hit, caught } = match([1.0, 1.02, 2.5, 3.05], [1.01, 2.0, 3.0]);
  assert.deepEqual(hit, [true, false, false, true]);
  assert.deepEqual(caught, [true, false, true]);
});

test('rhythm: rate from the mean interval, RMSSD from successive differences', () => {
  assert.equal(rhythm([0, 1]), null);
  const steady = rhythm([0, 1, 2, 3]);
  assert.ok(steady && Math.abs(steady.bpm - 60) < 1e-9 && steady.rmssd < 1e-9);
  const uneven = rhythm([0, 1, 2.1, 3.1]);
  assert.ok(uneven && Math.abs(uneven.rmssd - 100) < 1e-6);
});

test('the score counts every true beat and every detection once', () => {
  const rec = record();
  for (const [noise, step] of [[0, 0], [0.3, 3], [1, 0], [1, 5]]) {
    const a = analyse(rec, noise, step);
    assert.equal(a.score.clean + a.score.missed, rec.beats.length);
    assert.equal(a.score.clean + a.score.false, a.found.length);
    assert.equal(a.markers.length, a.score.clean + a.score.missed + a.score.false);
    const r = readout(a);
    assert.equal(r.found, a.found.length);
    assert.equal(r.generated, rec.beats.length);
    assert.ok(r.share >= 0 && r.share <= 100);
  }
});

test('without noise the readout matches the generated rhythm', () => {
  const r = readout(analyse(record(), 0, 3));
  assert.equal(r.share, 100);
  assert.equal(r.bpm, r.bpmTrue);
});

test('donut segments: lengths follow the shares, an empty score draws nothing', () => {
  const segments = donut({ clean: 8, missed: 1, false: 1 });
  assert.deepEqual(segments.map((s) => s.kind), ['clean', 'missed', 'false']);
  assert.deepEqual(segments.map((s) => s.dash), ['78.80 21.20', '8.80 91.20', '8.80 91.20']);
  assert.deepEqual(segments.map((s) => s.offset), ['25.00', '-55.00', '-65.00']);
  assert.deepEqual(donut({ clean: 5, missed: 0, false: 0 })[0].dash, '100.00 0.00');
  assert.ok(donut({ clean: 0, missed: 0, false: 0 }).every((s) => s.dash === '0.00 100.00'));
});

test('plot positions stay inside the frame and the path starts with a move', () => {
  assert.deepEqual(plotPoint(5, 0.25), { left: 50, top: 50 });
  assert.equal(plotPoint(0, 99).top, 3);
  assert.equal(plotPoint(0, -99).top, 97);
  const path = tracePath(record().clean);
  assert.match(path, /^M[\d.]+ [\d.]+(L[\d.]+ [\d.]+)+$/);
  assert.equal(filterLabel(0), 'Off');
  assert.equal(filterLabel(3), '28 ms window');
});
