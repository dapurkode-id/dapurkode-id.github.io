import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { gsmSchema } from './design/gsm-schema.ts';
import { gsmLoader } from './loaders/gsm.ts';

// Kolom opsional yang dikosongkan di CMS tersimpan sebagai '' atau null.
const opsional = <T extends z.ZodType>(skema: T) =>
  z.preprocess((nilai) => (nilai === '' || nilai === null ? undefined : nilai), skema.optional());

const gsm = defineCollection({ loader: gsmLoader(), schema: gsmSchema });

const situs = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/data/situs' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    email: z.email(),
    address: z.array(z.string()).min(1),
    social: z.array(z.object({ name: z.string(), url: z.url() })).default([]),
    whatsapp: opsional(z.string().regex(/^62\d{8,13}$/)),
  }),
});

const layanan = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/data/layanan' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    glyph: z.enum(['<', '/', '>']),
    order: z.number().int(),
  }),
});

const testimoni = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/data/testimoni' }),
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    role: z.string(),
    order: z.number().int(),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      image: image(),
      author: z.object({ name: z.string(), url: z.url(), image: image() }),
      tags: z.array(z.string()).min(1),
      publishedAt: opsional(z.coerce.date()),
      youtube: opsional(z.string().regex(/^[\w-]{11}$/, 'Isi dengan ID video, bukan tautannya')),
    }),
});

const portfolios = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/portfolios' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      client: z.string(),
      projectDate: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Tulis waktu pengerjaan sebagai TTTT-BB'),
      category: z.string(),
      description: z.string(),
      cover: image(),
      images: z.array(z.object({ src: image(), alt: z.string() })).min(1),
    }),
});

export const collections = { gsm, situs, layanan, testimoni, articles, portfolios };
