// Raw pieces of the original design (CSS + scripts + fixed header/footer), kept verbatim so the design does not change.
const raw = import.meta.glob('../chunks/*.html', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export function chunk(name: string): string {
  const key = `../chunks/${name}.html`;
  if (!(key in raw)) throw new Error(`Missing chunk ${name}`);
  return raw[key];
}

export function fill(html: string, values: Record<string, string>): string {
  return html.replace(/%%([A-Z_]+)%%/g, (m, k) => (k in values ? values[k] : m));
}
