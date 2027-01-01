import { getEntry } from 'astro:content';
import type { GsmDokumen, GsmJenis } from './gsm-schema.ts';

export async function ambilGsm<J extends GsmJenis>(jenis: J): Promise<GsmDokumen<J>> {
  const entri = await getEntry('gsm', jenis);
  if (!entri || entri.data.jenis !== jenis) throw new Error(`GSM: dokumen "${jenis}" tidak tersedia.`);
  return entri.data as GsmDokumen<J>;
}
