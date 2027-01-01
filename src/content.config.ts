import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { gsmSchema } from './design/gsm-schema.ts';
import { gsmLoader } from './loaders/gsm.ts';

const gsm = defineCollection({ loader: gsmLoader(), schema: gsmSchema });

const situs = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/data/situs' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    email: z.email(),
    address: z.array(z.string()).min(1),
    social: z.array(z.object({ name: z.string(), url: z.url() })),
    whatsapp: z.string().regex(/^62\d{8,13}$/).optional(),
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

export const collections = { gsm, situs, layanan, testimoni };
