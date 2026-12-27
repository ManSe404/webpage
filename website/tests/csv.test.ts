// parseCsv reads the publication list (src/data/publications.csv) at build time.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseCsv } from '../src/lib/csv.ts';

test('rows are keyed by the header row', () => {
  assert.deepEqual(parseCsv('year,title\n2024,First\n2025,Second\n'), [
    { year: '2024', title: 'First' },
    { year: '2025', title: 'Second' },
  ]);
});

test('a quoted field keeps its commas, escaped quotes and line breaks', () => {
  const rows = parseCsv('title,venue\n"One, two","say ""hi"""\n"line\nbreak",x\n');
  assert.deepEqual(rows, [
    { title: 'One, two', venue: 'say "hi"' },
    { title: 'line\nbreak', venue: 'x' },
  ]);
});

test('Windows and old Mac line endings read like \\n', () => {
  const expected = [{ a: '1', b: '2' }];
  assert.deepEqual(parseCsv('a,b\r\n1,2\r\n'), expected);
  assert.deepEqual(parseCsv('a,b\r1,2\r'), expected);
});

test('a file without a final newline keeps its last row', () => {
  assert.deepEqual(parseCsv('a,b\n1,2'), [{ a: '1', b: '2' }]);
});

test('blank lines are skipped and cells are trimmed', () => {
  assert.deepEqual(parseCsv('\n a , b \n\n 1 , 2 \n , \n'), [{ a: '1', b: '2' }]);
});

test('a short row gets empty strings, extra cells are dropped', () => {
  assert.deepEqual(parseCsv('a,b,c\n1\n1,2,3,4\n'), [
    { a: '1', b: '', c: '' },
    { a: '1', b: '2', c: '3' },
  ]);
});

test('an empty file or a header alone gives no rows', () => {
  assert.deepEqual(parseCsv(''), []);
  assert.deepEqual(parseCsv('a,b\n'), []);
});
