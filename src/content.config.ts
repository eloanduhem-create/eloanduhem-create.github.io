import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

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
    z.object({
      title: z.string(),
      order: z.number(),
      main_category: z.string(),
      categories: z.array(z.string()),
      colors: z.object({ background: z.string(), text: z.string(), hover: z.string().optional(), over: z.string().optional() }),
      dot_blend: z.boolean().optional(),
      slide: z.object({ desktop: image(), mobile: image().optional(), focus_x: z.number().default(0.5), focus_y: z.number().default(0.5) }),
      cover: z.object({ desktop: image(), mobile: image().optional() }),
      card: z.object({ desktop: image(), mobile: image().optional() }),
      es: lang,
      ca: lang,
      gallery: z.array(z.any()),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    background: z.string().default('#f33b1c'),
    template: z.enum(['libre', 'digame']).default('libre'),
    es: z.object({ menu_title: z.string(), meta_title: z.string(), meta_description: z.string().optional(), clock_label: z.string().optional() }),
    ca: z.object({ menu_title: z.string(), meta_title: z.string(), meta_description: z.string().optional(), clock_label: z.string().optional() }),
    chips: z.array(z.object({ es: z.object({ label: z.string(), url: z.string() }), ca: z.object({ label: z.string(), url: z.string() }), external: z.boolean().default(false) })).default([]),
    blocks: z.array(z.any()).default([]),
  }),
});

export const collections = { projects, pages };
