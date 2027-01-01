function luminans(hex: string): number {
  const kanal = (awal: number): number => {
    const nilai = Number.parseInt(hex.slice(awal, awal + 2), 16) / 255;
    return nilai <= 0.04045 ? nilai / 12.92 : ((nilai + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * kanal(1) + 0.7152 * kanal(3) + 0.0722 * kanal(5);
}

/** Rasio kontras WCAG antara dua warna #RRGGBB. */
export function kontras(a: string, b: string): number {
  const la = luminans(a);
  const lb = luminans(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}
