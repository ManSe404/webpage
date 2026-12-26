// The honeycomb layout places project cells on the server and again in the
// browser after a filter hides some, so both must agree on these numbers.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cols, place, tracks } from '../src/lib/honeycomb.ts';

test('cells fill a row two half-columns apart', () => {
  assert.deepEqual([0, 1, 2, 3].map((i) => place(i, 4)), [
    { row: 1, col: 1 },
    { row: 1, col: 3 },
    { row: 1, col: 5 },
    { row: 1, col: 7 },
  ]);
});

test('every second row shifts by one half-column', () => {
  assert.deepEqual(place(4, 4), { row: 2, col: 2 });
  assert.deepEqual(place(7, 4), { row: 2, col: 8 });
  assert.deepEqual(place(8, 4), { row: 3, col: 1 });
});

test('no two cells share a position and none passes the column count', () => {
  for (const perRow of [2, 4, 6]) {
    for (let n = 1; n <= 40; n++) {
      const seen = new Set<string>();
      for (let i = 0; i < n; i++) {
        const { row, col } = place(i, perRow);
        assert.ok(col + 1 <= cols(n, perRow), `n=${n} perRow=${perRow} i=${i}: cell ends past the grid`);
        seen.add(`${row}:${col}`);
      }
      assert.equal(seen.size, n);
    }
  }
});

test('every row but the last takes three quarters of a cell', () => {
  assert.equal(tracks(0, 4), 'var(--h)');
  assert.equal(tracks(4, 4), 'var(--h)');
  assert.equal(tracks(5, 4), 'calc(var(--h) * 0.75) var(--h)');
  assert.equal(tracks(9, 4).split(' var(--h)').length, 2);
  assert.equal(tracks(9, 4).match(/0\.75/g)?.length, 2);
});

test('columns: two per cell of the widest row, one more once a second row shifts', () => {
  assert.equal(cols(0, 4), 2);
  assert.equal(cols(3, 4), 6);
  assert.equal(cols(4, 4), 8);
  assert.equal(cols(5, 4), 9);
  assert.equal(cols(30, 6), 13);
});
