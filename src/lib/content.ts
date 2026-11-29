import { getCollection } from 'astro:content';

/** Published projects only: never drafts, never without client consent. */
export async function publishedProjects() {
  const all = await getCollection('projects', ({ data }) => !data.draft && data.client_consent);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function visibleServices() {
  const all = await getCollection('services', ({ data }) => data.status !== 'hidden');
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Splits a markdown body into its Arabic part and its English part (after <!-- en -->). */
export function splitBody(body: string | undefined) {
  const [ar = '', en = ''] = (body ?? '').split('<!-- en -->');
  const paras = (txt: string) =>
    txt
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);
  return { ar: paras(ar), en: paras(en) };
}

/** Plot-size group used by the filters and "similar plots": 400 / 500 (500–700) / 800 (over 700). */
export function plotBucket(m2?: number | null): '400' | '500' | '800' | '' {
  if (!m2) return '';
  if (m2 <= 450) return '400';
  if (m2 <= 700) return '500';
  return '800';
}

export function region(countryEn?: string): 'kw' | 'gulf' {
  return !countryEn || countryEn === 'Kuwait' ? 'kw' : 'gulf';
}

export function youtubeId(url?: string): string | null {
  if (!url) return null;
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}
