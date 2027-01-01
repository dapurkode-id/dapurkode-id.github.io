import { z } from 'astro/zod';

const hex = z.string().regex(/^#[0-9A-F]{6}$/, 'Tulis warna sebagai #RRGGBB dengan huruf besar');

const dasar = {
  sumber: z.object({
    dokumen: z.string(),
    halaman: z.array(z.number().int().positive()).min(1),
  }),
  todo: z.array(z.string()).default([]),
};

export const gsmSchema = z.discriminatedUnion('jenis', [
  z.strictObject({
    ...dasar,
    jenis: z.literal('warna'),
    token: z.strictObject({ oranye: hex, merah: hex }),
    turunan: z.strictObject({ hitam: hex }),
  }),
  z.strictObject({
    ...dasar,
    jenis: z.literal('tipografi'),
    keluarga: z.string(),
    potongan: z.array(z.string()).min(1),
    web: z.object({ keluarga: z.string(), alasan: z.string() }),
  }),
  z.strictObject({
    ...dasar,
    jenis: z.literal('logo'),
    ukuranMinimumPx: z.number().positive(),
    ruangKosong: z.object({ acuan: z.string(), rasioTinggi: z.number().positive().max(1) }),
    larangan: z.array(z.string()).min(1),
  }),
  z.strictObject({
    ...dasar,
    jenis: z.literal('elemen-estetis'),
    warna: z.array(z.enum(['oranye', 'merah'])).min(1),
    gaya: z.array(z.enum(['isi', 'garis'])).min(1),
  }),
]);

export type Gsm = z.infer<typeof gsmSchema>;
export type GsmJenis = Gsm['jenis'];
export type GsmDokumen<J extends GsmJenis> = Extract<Gsm, { jenis: J }>;

export const gsmWajib = ['warna', 'tipografi', 'logo', 'elemen-estetis'] as const satisfies readonly GsmJenis[];
