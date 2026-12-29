export type Medium = "darat" | "air" | "udara";

export const VEHICLES = [
  ["kapalPesiar", "Kapal Pesiar", "🛳️", "air"],
  ["kapalFerry", "Kapal Ferry Penumpang", "⛴️", "air"],
  ["kapalPerang", "Kapal Perang", "🚢", "air"],
  ["perahu", "Perahu Nelayan", "⛵", "air"],
  ["speedboat", "Speedboat", "🚤", "air"],
  ["kapalBajakLaut", "Kapal Layar Bajak Laut", "🏴‍☠️", "air"],
  ["pesawat", "Pesawat Penumpang", "✈️", "udara"],
  ["jetTempur", "Jet Tempur", "🛩️", "udara"],
  ["helikopter", "Helikopter", "🚁", "udara"],
  ["balonUdara", "Balon Udara", "🎈", "udara"],
  ["mobil", "Mobil Sedan", "🚗", "darat"],
  ["mobilMewah", "Mobil Sport Mewah", "🏎️", "darat"],
  ["mobilPolisi", "Mobil Polisi", "🚓", "darat"],
  ["ambulans", "Ambulans", "🚑", "darat"],
  ["pemadam", "Mobil Pemadam", "🚒", "darat"],
  ["bus", "Bus", "🚌", "darat"],
  ["truk", "Truk", "🚚", "darat"],
  ["tank", "Tank", "🪖", "darat"],
  ["motor", "Motor", "🏍️", "darat"],
  ["sepeda", "Sepeda", "🚲", "darat"],
  ["becak", "Becak", "🛺", "darat"],
  ["kereta", "Kereta Api", "🚆", "darat"],
] as const;

export type VehicleKind = (typeof VEHICLES)[number][0];
export const vehicleInfo = (k: VehicleKind) => {
  const v = VEHICLES.find((x) => x[0] === k)!;
  return { kind: v[0], name: v[1], icon: v[2], medium: v[3] as Medium };
};
