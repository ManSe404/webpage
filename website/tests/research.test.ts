// The research page shows numbers computed in src/lib/research.ts. These tests
// pin each of them on a small made-up list and on the tracked publication list.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parseCsv } from '../src/lib/csv.ts';
import { headline, newestFirst, peak, perYear, topics, type Work } from '../src/lib/research.ts';

const work = (year: number, title: string, topic: string, role: string, citations: number): Work => ({
  year,
  title,
  topic,
  role,
  citations,
});

const sample: Work[] = [
  work(2021, 'Beta', 'Cardiology', 'Co-author', 4),
  work(2024, 'Delta', 'Machine learning', 'First author', 0),
  work(2021, 'Alpha', 'Machine learning', 'First author', 9),
  work(2019, 'Gamma', 'Cardiology', 'Co-author', 2),
  work(2024, 'Epsilon', 'Signal processing', 'Co-author', 1),
];

test('newest first: by year, then by title, without reordering the input', () => {
  assert.deepEqual(newestFirst(sample).map((p) => p.title), ['Delta', 'Epsilon', 'Alpha', 'Beta', 'Gamma']);
  assert.equal(sample[0].title, 'Beta');
});

test('works per year: oldest first, only the years that have a work', () => {
  assert.deepEqual(perYear(sample), [
    { year: 2019, count: 1 },
    { year: 2021, count: 2 },
    { year: 2024, count: 2 },
  ]);
  assert.deepEqual(perYear([]), []);
});

test('peak is the tallest bar and 1 for an empty list', () => {
  assert.equal(peak(perYear(sample)), 2);
  assert.equal(peak([]), 1);
  assert.equal(peak([{ count: 0 }]), 1);
});

test('research areas: busiest first, the name breaks a tie', () => {
  assert.deepEqual(topics(sample), [
    { topic: 'Cardiology', count: 2 },
    { topic: 'Machine learning', count: 2 },
    { topic: 'Signal processing', count: 1 },
  ]);
  assert.deepEqual(topics([]), []);
});

test('headline: works, citations, h-index and first-author works', () => {
  assert.deepEqual(headline(sample), { works: 5, totalCitations: 16, hIndex: 2, firstAuthorCount: 2 });
  assert.deepEqual(headline([]), { works: 0, totalCitations: 0, hIndex: 0, firstAuthorCount: 0 });
});

test('only the exact role "First author" counts as first author', () => {
  assert.equal(headline([work(2020, 'a', 't', 'first author', 0), work(2020, 'b', 't', 'Co-first author', 0)]).firstAuthorCount, 0);
});

const tracked: Work[] = parseCsv(readFileSync(new URL('../src/data/publications.csv', import.meta.url), 'utf8')).map(
  (row) => ({
    year: Number(row.year),
    title: row.title,
    topic: row.topic,
    role: row.role,
    citations: Number(row.citations),
  }),
);

test('on the tracked list the bars and the areas each add up to the number of works', () => {
  const total = headline(tracked);
  assert.equal(total.works, tracked.length);
  assert.equal(perYear(tracked).reduce((sum, b) => sum + b.count, 0), tracked.length);
  assert.equal(topics(tracked).reduce((sum, t) => sum + t.count, 0), tracked.length);
  assert.ok(total.firstAuthorCount <= tracked.length);
  assert.ok(peak(perYear(tracked)) <= tracked.length);
});

test('on the tracked list the years rise, the areas fall and the list is newest first', () => {
  const years = perYear(tracked).map((b) => b.year);
  assert.deepEqual(years, [...years].sort((a, b) => a - b));
  const counts = topics(tracked).map((t) => t.count);
  assert.deepEqual(counts, [...counts].sort((a, b) => b - a));
  const listed = newestFirst(tracked).map((p) => p.year);
  assert.deepEqual(listed, [...listed].sort((a, b) => b - a));
});
