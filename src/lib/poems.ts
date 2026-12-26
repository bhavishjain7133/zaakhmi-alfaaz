import { getCollection, type CollectionEntry } from 'astro:content';
import settings from '../data/settings.json';

export type Poem = CollectionEntry<'poems'>;

export const site = settings;

/** Prefix a site path with the base URL (the site lives under /zaakhmi-alfaaz/ on GitHub Pages). */
export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + '/' + path.replace(/^\//, '');
}

/** URL-safe id for a genre heading. */
export function genreId(name: string, i: number) {
  return 'g' + (i + 1);
}

export function slugOf(p: Poem) {
  return p.id.split('/').pop()!;
}

export function cleanBody(p: Poem) {
  return (p.body ?? '').replace(/\r\n/g, '\n').replace(/^\n+|\s+$/g, '');
}

/** First few lines for the hover preview. */
export function previewLines(p: Poem, max = 12) {
  const lines = cleanBody(p).split('\n');
  return { text: lines.slice(0, max).join('\n'), more: lines.length > max };
}

const byTitle = (a: Poem, b: Poem) => a.data.title.localeCompare(b.data.title, 'hi');
/** Numbered poems (chapters) go in their order; the rest alphabetically. */
const byOrder = (a: Poem, b: Poem) =>
  (a.data.order ?? 1e9) - (b.data.order ?? 1e9) || byTitle(a, b);

/** Number of poems shown on the site. */
export async function poemCount() {
  return (await getCollection('poems')).filter((p) => !p.data.hidden).length;
}

/** Visible poems grouped by genre, in the order set in settings. */
export async function poemsByGenre() {
  const all = (await getCollection('poems')).filter((p) => !p.data.hidden);
  const order = settings.genres.map((g) => g.name);
  const known = new Set(order.map((g) => g.toLowerCase()));
  // Any genre used by a poem but missing from settings still gets a column.
  for (const p of all) {
    if (!known.has(p.data.genre.toLowerCase())) {
      order.push(p.data.genre);
      known.add(p.data.genre.toLowerCase());
    }
  }
  type G = { name: string; gloss?: string; featured?: boolean };
  const find = (n: string) => (settings.genres as G[]).find((g) => g.name.toLowerCase() === n.toLowerCase());
  const glossOf = (n: string) => find(n)?.gloss ?? '';
  return order
    .map((name) => ({
      name,
      gloss: glossOf(name),
      featured: !!find(name)?.featured,
      poems: all.filter((p) => p.data.genre.toLowerCase() === name.toLowerCase()).sort(byOrder),
    }))
    .filter((g) => g.poems.length > 0);
}
