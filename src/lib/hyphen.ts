import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const es = require('hyphen/es');
const ca = require('hyphen/ca');

// The original pages had soft hyphens typed by hand inside long words: now they are added automatically.
export function soft(text: string, lang: 'es' | 'ca'): string {
  const mod = lang === 'es' ? es : ca;
  return mod.hyphenateHTMLSync(text, { hyphenChar: '­', minWordLength: 5 });
}
