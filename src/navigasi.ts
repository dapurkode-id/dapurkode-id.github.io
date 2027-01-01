export interface ItemNavigasi {
  label: string;
  href: string;
  bagian: string;
}

export const navigasi: readonly ItemNavigasi[] = [
  { label: 'Layanan', href: '/#layanan', bagian: 'layanan' },
  { label: 'Testimoni', href: '/#testimoni', bagian: 'testimoni' },
];
