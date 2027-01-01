import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { gsmSchema } from './design/gsm-schema.ts';
import { gsmLoader } from './loaders/gsm.ts';

// Kolom opsional yang dikosongkan di CMS tersimpan sebagai '' atau null.
const opsional = <T extends z.ZodType>(skema: T) =>
  z.preprocess((nilai) => (nilai === '' || nilai === null ? undefined : nilai), skema.optional());

/** Terjemahan Inggris: kosong seluruhnya berarti belum diterjemahkan, terisi sebagian menggagalkan build. */
const inggris = <T extends z.ZodRawShape>(bentuk: T) =>
  z.preprocess((nilai) => {
    if (nilai === null || typeof nilai !== 'object') return undefined;
    const terisi = Object.entries(nilai).filter(([, isi]) => isi !== '' && isi !== null);
    return terisi.length ? Object.fromEntries(terisi) : undefined;
  }, z.object(bentuk).optional());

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
    en: z.object({ description: z.string() }),
  }),
});

const layanan = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/data/layanan' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().int(),
    en: inggris({ title: z.string(), description: z.string() }),
  }),
});

const testimoni = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/data/testimoni' }),
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    role: z.string(),
    order: z.number().int(),
    en: inggris({ quote: z.string(), name: z.string(), role: z.string() }),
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

/** Terjemahan artikel. Gambar utama, penulis, tanggal, dan video diambil dari artikel asli. */
const articlesEn = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles-en' }),
  schema: z.object({
    // Pages CMS menyimpan rujukan sebagai jalur berkas.
    original: z.string().transform((nilai) => nilai.replace(/^.*\//, '').replace(/\.md$/, '')),
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()).min(1),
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
      images: z.array(z.object({ src: image(), alt: z.string(), altEn: opsional(z.string()) })).min(1),
      en: inggris({ name: z.string(), category: z.string(), description: z.string() }),
    }),
});

export const collections = { gsm, situs, layanan, testimoni, articles, articlesEn, portfolios };
