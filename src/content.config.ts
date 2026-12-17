import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// The CMS writes an empty field as "" or null: for the site that simply means "not filled in".
const dropEmpty = (v: any): any => {
  if (Array.isArray(v)) return v.map(dropEmpty);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).filter(([, x]) => x !== '' && x !== null).map(([k, x]) => [k, dropEmpty(x)]));
  return v;
};

const lang = z.object({
  summary: z.string(),
  caption: z.string(),
  intro_title: z.string(),
  intro_text: z.string(),
});

const gallery = z.array(
  z.discriminatedUnion('type', [
    z.object({ type: z.literal('full'), image: z.string().optional(), file: z.string().optional(), aspect: z.string().optional() }),
    z.object({ type: z.literal('two'), images: z.array(z.string()) }),
    z.object({ type: z.literal('three'), images: z.array(z.string()) }),
    z.object({
      type: z.literal('text_photo'),
      photo_side: z.enum(['left', 'right']),
      image: z.string().optional(),
      file: z.string().optional(),
      aspect: z.string().optional(),
      es: z.object({ label: z.string(), text: z.string() }),
      ca: z.object({ label: z.string(), text: z.string() }),
    }),
  ]),
);

const projects = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.preprocess(dropEmpty, z.object({
      title: z.string(),
      order: z.number(),
      main_categories: z.preprocess((v) => (Array.isArray(v) ? v.flat() : v ? [v] : v), z.array(z.string()).min(1).max(3)),
      categories: z.preprocess((v) => (Array.isArray(v) ? v.flat() : v), z.array(z.string())),
      colors: z.object({ background: z.string(), text: z.string(), hover: z.string().optional(), over: z.string().optional() }),
      dot_blend: z.boolean().optional(),
      show_on_home: z.boolean().default(true), // false = the project only appears on the Projects page, not in the home carousel
      slide: z.object({ desktop: image().optional(), mobile: image().optional(), focus_x: z.number().default(0.5), focus_y: z.number().default(0.5) }).default({ focus_x: 0.5, focus_y: 0.5 }), // empty in the CMS = the cover photo is used
      cover: z.object({ desktop: image(), mobile: image().optional() }),
      card: z.object({ desktop: image(), mobile: image().optional() }),
      es: lang,
      ca: lang,
      gallery: z.array(z.any()),
    })),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/pages' }),
  schema: z.preprocess(dropEmpty, z.object({
    title: z.string(),
    background: z.string().default('#f33b1c'),
    template: z.enum(['libre', 'digame', 'work']).default('libre'),
    es: z.object({ menu_title: z.string(), meta_title: z.string(), meta_description: z.string().optional(), clock_label: z.string().optional(), all_label: z.string().optional() }),
    ca: z.object({ menu_title: z.string(), meta_title: z.string(), meta_description: z.string().optional(), clock_label: z.string().optional(), all_label: z.string().optional() }),
    chips: z.array(z.object({ es: z.object({ label: z.string(), url: z.string() }), ca: z.object({ label: z.string(), url: z.string() }), external: z.boolean().default(false) })).default([]),
    blocks: z.array(z.any()).default([]),
    // Projects page only (template: work)
    colors: z.object({ chip_border: z.string().optional(), chip_text: z.string().optional(), chip_hover_bg: z.string().optional(), chip_selected_bg: z.string().optional(), chip_selected_text: z.string().optional() }).default({}),
    categories: z.array(z.object({ key: z.string(), es: z.string(), ca: z.string().optional() })).default([]),
  })),
});

export const collections = { projects, pages };
