// The research page and the home dashboard compute their headline numbers
// from src/data/publications.csv. These tests pin the helpers and check that
// the tracked list is one the helpers can count.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parseCsv } from '../src/lib/csv.ts';
import { hIndex, topCited } from '../src/lib/dashboard.ts';

test('h-index is the largest h where h works have at least h citations', () => {
  assert.equal(hIndex([]), 0);
  assert.equal(hIndex([0, 0, 0]), 0);
  assert.equal(hIndex([1]), 1);
  assert.equal(hIndex([10, 8, 5, 4, 3]), 4);
  assert.equal(hIndex([3, 0, 6, 1, 5]), 3);
  assert.equal(hIndex([25, 8, 5, 3, 3]), 3);
  assert.equal(hIndex([100]), 1);
});

test('h-index does not reorder the list it is given', () => {
  const citations = [1, 9, 3];
  hIndex(citations);
  assert.deepEqual(citations, [1, 9, 3]);
});

test('top cited: most citations first, the newer work on a tie', () => {
  const work = (title: string, citations: number, year: number) => ({ data: { title, citations, year } });
  const list = [work('a', 2, 2020), work('b', 9, 2019), work('c', 2, 2024), work('d', 0, 2025)];
  // Only `data.citations` and `data.year` are read; the rest of a collection entry is not needed here.
  const top = topCited(list as never, 3) as unknown as typeof list;
  assert.deepEqual(top.map((p) => p.data.title), ['b', 'c', 'a']);
  assert.equal(list[0].data.title, 'a');
});

const rows = parseCsv(readFileSync(new URL('../src/data/publications.csv', import.meta.url), 'utf8'));

test('the publication list has the columns the pages count', () => {
  assert.ok(rows.length > 0);
  for (const row of rows) {
    assert.deepEqual(Object.keys(row), ['year', 'title', 'venue', 'type', 'topic', 'role', 'citations', 'url']);
    assert.match(row.year, /^(19|20)\d{2}$/, row.title);
    assert.match(row.citations, /^\d+$/, row.title);
    assert.ok(row.title && row.venue && row.type && row.topic && row.role, row.title);
  }
});

test('the numbers computed from the list are consistent with each other', () => {
  const citations = rows.map((r) => Number(r.citations));
  const total = citations.reduce((sum, c) => sum + c, 0);
  const h = hIndex(citations);
  assert.ok(h <= rows.length);
  assert.ok(h * h <= total);
  assert.equal(citations.filter((c) => c >= h).length >= h, true);
  assert.equal(citations.filter((c) => c >= h + 1).length < h + 1, true);
  const perYear = new Map<string, number>();
  for (const r of rows) perYear.set(r.year, (perYear.get(r.year) ?? 0) + 1);
  assert.equal([...perYear.values()].reduce((sum, n) => sum + n, 0), rows.length);
});
