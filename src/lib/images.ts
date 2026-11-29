// Project images are pre-processed (WebP, metadata stripped) into three widths
// that sit next to the project's index.md: <name>-2000.webp, -1200.webp, -600.webp.
const files = import.meta.glob('/src/content/projects/**/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const WIDTHS = [600, 800, 1200, 2000];

export interface Responsive {
  src: string;
  srcset: string;
}

export function projectImage(projectId: string, file: string): Responsive | null {
  const name = file.replace(/^\.\//, '').replace(/-(600|1200|2000)\.webp$/, '');
  const found = WIDTHS.map((w) => [w, files[`/src/content/projects/${projectId}/${name}-${w}.webp`]] as const).filter(
    // Only the sizes actually exported for this image (small originals are never upscaled).
    ([, url]) => Boolean(url),
  );
  if (!found.length) return null;
  const mid = found.find(([w]) => w === 1200) ?? found[found.length - 1];
  return {
    src: mid[1] as string,
    srcset: found.map(([w, url]) => `${url} ${w}w`).join(', '),
  };
}
