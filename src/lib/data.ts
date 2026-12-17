import fs from 'node:fs';
import path from 'node:path';
import { load } from 'js-yaml';

function read(file: string): any {
  return load(fs.readFileSync(path.resolve('src/data', file), 'utf8'));
}
export const site = read('site.yaml');
export const menu = read('menu.yaml');
export const home = read('home.yaml');

export type Lang = 'es' | 'ca';
export const suffix = (lang: Lang) => (lang === 'ca' ? '-cat' : '');
export const htmlName = (slug: string, lang: Lang) => `${slug}${suffix(lang)}.html`;

export function catLabel(key: string, lang: Lang): string {
  const c = site.categories.find((x: any) => x.key === key);
  return c ? c[lang] : key;
}
