// The numbers the research page shows above and beside the publication list.
// Everything here is derived at build time from src/data/publications.csv, so
// the numbers cannot drift from the list underneath them.
import { hIndex } from './dashboard.ts';

/** The fields of a publication the research page counts. */
export interface Work {
  year: number;
  title: string;
  topic: string;
  role: string;
  citations: number;
}

/** Newest year first, then by title; the list given is left as it was. */
export function newestFirst<T extends Work>(works: T[]): T[] {
  return [...works].sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
}

/** Works per year, oldest to newest, for the activity bars; a year without a work has no bar. */
export function perYear(works: Work[]): { year: number; count: number }[] {
  const years = [...new Set(works.map((p) => p.year))].sort((a, b) => a - b);
  return years.map((year) => ({
    year,
    count: works.filter((p) => p.year === year).length,
  }));
}

/** The tallest bar, never under 1 so an empty list divides safely. */
export function peak(buckets: { count: number }[]): number {
  return Math.max(...buckets.map((bucket) => bucket.count), 1);
}

/** Research areas with the number of works behind each, busiest first, then by name. */
export function topics(works: Work[]): { topic: string; count: number }[] {
  return [...new Set(works.map((p) => p.topic))]
    .map((topic) => ({
      topic,
      count: works.filter((p) => p.topic === topic).length,
    }))
    .sort((a, b) => b.count - a.count || a.topic.localeCompare(b.topic));
}

export interface Headline {
  works: number;
  totalCitations: number;
  /** The same helper feeds the home dashboard, so both pages always agree. */
  hIndex: number;
  firstAuthorCount: number;
}

/** The four headline numbers of the research page. */
export function headline(works: Work[]): Headline {
  return {
    works: works.length,
    totalCitations: works.reduce((sum, p) => sum + p.citations, 0),
    hIndex: hIndex(works.map((p) => p.citations)),
    firstAuthorCount: works.filter((p) => p.role === 'First author').length,
  };
}
