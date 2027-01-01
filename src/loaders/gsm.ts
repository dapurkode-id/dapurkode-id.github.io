import { glob, type Loader } from 'astro/loaders';
import { gsmSchema, gsmWajib } from '../design/gsm-schema.ts';

/** Membaca gsm/*.md dan menghentikan build jika ada dokumen wajib yang hilang atau salah nama. */
export function gsmLoader(base = './gsm'): Loader {
  const berkas = glob({ pattern: '*.md', base });
  return {
    name: 'gsm',
    schema: gsmSchema,
    async load(context) {
      await berkas.load(context);
      for (const jenis of gsmWajib) {
        const entri = context.store.get(jenis);
        if (!entri) throw new Error(`GSM: ${base}/${jenis}.md tidak ditemukan.`);
        if (entri.data['jenis'] !== jenis) {
          throw new Error(`GSM: ${base}/${jenis}.md berisi jenis "${String(entri.data['jenis'])}".`);
        }
      }
    },
  };
}
