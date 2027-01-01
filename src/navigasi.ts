export interface ItemNavigasi {
  label: string;
  href: string;
}

export const navigasi: readonly ItemNavigasi[] = [
  { label: 'Layanan', href: '/#layanan' },
  { label: 'Portofolio', href: '/portfolios' },
  { label: 'Artikel', href: '/articles' },
];
