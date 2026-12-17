import type { ImageMetadata } from 'astro';

// Every picture a client uploads through the CMS lands in src/assets: it is optimized automatically at build time.
const all = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{jpg,jpeg,png,webp,avif,JPG,PNG}', { eager: true });

export function resolveImage(p: string | undefined): ImageMetadata | undefined {
  if (!p) return undefined;
  const key = '/src/assets/' + p.replace(/^(\.\.\/)+assets\//, '').replace(/^\/?src\/assets\//, '');
  const hit = all[key];
  if (!hit) throw new Error(`Image not found in src/assets: ${p}`);
  return hit.default;
}

const PORTRAIT = [2 / 3, 3 / 4, 4 / 5];
const LANDSCAPE = [3 / 2, 4 / 3, 16 / 9];

// Every photo frame has the shape of its photo (the nearest of the standard frames the design uses)
export function frameClass(img: ImageMetadata): string {
  const r = img.width / img.height;
  if (Math.abs(r - 1) < 0.05) return 'aspect-square';
  const opts = r < 1 ? PORTRAIT : LANDSCAPE;
  const best = opts.reduce((a, b) => (Math.abs(Math.log(b / r)) < Math.abs(Math.log(a / r)) ? b : a));
  if (best === 16 / 9) return 'aspect-video';
  const label = { [2 / 3]: '2/3', [3 / 4]: '3/4', [4 / 5]: '4/5', [3 / 2]: '3/2', [4 / 3]: '4/3' }[best];
  return `aspect-[${label}]`;
}

export function aspectClass(a: string | undefined): string {
  if (!a) return 'aspect-[4/3]';
  if (a === '16/9') return 'aspect-video';
  return `aspect-[${a}]`;
}
