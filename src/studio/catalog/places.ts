// 25 place types x 5 architecture styles x 4 moods x 2 (exterior/interior) = 1000 backgrounds

export const PLACE_TYPES = [
  ["rumah", "Rumah", "🏠"], ["rumahMewah", "Rumah Mewah", "🏰"], ["ruko", "Ruko", "🏪"], ["gedung", "Gedung Perkantoran", "🏢"],
  ["sekolah", "Sekolah & Ruang Kelas", "🏫"], ["kepsek", "Kantor Kepala Sekolah", "🎓"], ["polisi", "Kantor Polisi", "🚓"], ["penjara", "Penjara", "⛓️"],
  ["rumahSakit", "Rumah Sakit", "🏥"], ["bengkel", "Bengkel", "🔧"], ["pasar", "Pasar", "🧺"], ["kota", "Jalan Kota", "🏙️"],
  ["restoran", "Restoran & Dapur", "🍜"], ["bank", "Bank", "🏦"], ["istana", "Istana", "👑"], ["pabrik", "Pabrik", "🏭"],
  ["pelabuhan", "Pelabuhan", "⚓"], ["bandara", "Bandara", "🛫"], ["pantai", "Pantai", "🏖️"], ["sawah", "Sawah & Desa", "🌾"],
  ["hutan", "Hutan", "🌲"], ["stadion", "Stadion", "🏟️"], ["studio", "Studio & Panggung", "🎬"], ["lab", "Laboratorium", "🧪"],
  ["angker", "Rumah Tua Angker", "👻"],
] as const;

export type PlaceType = (typeof PLACE_TYPES)[number][0];

export const ARCH_STYLES = ["Modern", "Klasik Eropa", "Mewah Emas", "Nusantara", "Minimalis"] as const;
export const MOODS = ["Pagi Cerah", "Sore Biru Lembut", "Malam Berlampu", "Malam Biru Lembut"] as const;

export interface PlaceSpec {
  type: PlaceType;
  style: number;
  mood: number;
  inside: boolean;
}

export const PLACE_TOTAL = PLACE_TYPES.length * ARCH_STYLES.length * MOODS.length * 2; // 1000

export function placeFromNumber(n: number): PlaceSpec {
  const i = Math.max(0, Math.min(PLACE_TOTAL - 1, n - 1));
  return {
    type: PLACE_TYPES[Math.floor(i / 40)][0],
    style: Math.floor(i / 8) % 5,
    mood: Math.floor(i / 2) % 4,
    inside: i % 2 === 1,
  };
}

export function placeNumber(p: PlaceSpec) {
  const t = PLACE_TYPES.findIndex((x) => x[0] === p.type);
  return t * 40 + p.style * 8 + p.mood * 2 + (p.inside ? 1 : 0) + 1;
}

export const placeLabel = (type: PlaceType) => PLACE_TYPES.find((x) => x[0] === type)![1];
export const placeName = (p: PlaceSpec) =>
  `${placeLabel(p.type)} ${ARCH_STYLES[p.style]} · ${MOODS[p.mood]} · ${p.inside ? "Interior" : "Eksterior"}`;
