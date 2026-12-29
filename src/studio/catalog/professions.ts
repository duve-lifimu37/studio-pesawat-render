import type { Hat, Look, Outfit, Tool } from "./looks";
import { seeded } from "./looks";
import type { PlaceType } from "./places";

export interface Profession {
  id: number;
  name: string;
  category: string;
  outfit: Outfit;
  top: string;
  bottom: string;
  hat: Hat;
  tool: Tool;
  place: PlaceType;
}

// name|outfit|top|bottom|hat|tool|place
const DATA: [string, string][] = [
  ["Keamanan & Hukum", `Polisi|seragam|#7a6a48|#3f3626|polisi|borgol|polisi
Polisi Lalu Lintas|rompi|#d6e02a|#3f3626|polisi|tongkat|kota
Detektif|jas|#6b5a40|#2e2a24|koboi|senter|polisi
Tentara|seragam|#4a6a34|#34482a|baret|teropong|hutan
Pilot Jet Tempur|overall|#56663a|#56663a|balap|peta|bandara
Marinir|seragam|#2e4a6a|#1e2e44|baret|teropong|pelabuhan
Satpam|seragam|#e8e4da|#1c2440|polisi|tongkat|bank
Hakim|jubah|#17151c|#17151c|none|palu|gedung
Jaksa|jubah|#2a1f2e|#141018|none|buku|gedung
Pengacara|jas|#1f2538|#1f2538|none|koper|gedung
Sipir Penjara|seragam|#38485e|#222a38|polisi|tongkat|penjara
Pemadam Kebakaran|overall|#c8541e|#8a3410|pemadam|selang|kota
Tim SAR|rompi|#f26a1a|#22304a|proyek|senter|pantai
Penjaga Pantai|olahraga|#e0301e|#e0301e|bisbol|teropong|pantai
Petugas Imigrasi|seragam|#2a3a5a|#1a2438|polisi|buku|bandara
Petugas Bea Cukai|seragam|#23406a|#182a48|polisi|tablet|pelabuhan
Polisi Hutan|seragam|#5c6e38|#3a4424|jerami|teropong|hutan
Agen Rahasia|jas|#101014|#101014|none|tablet|studio
Pawang Anjing Polisi|seragam|#5a5040|#332d24|bisbol|tongkat|polisi
Penjinak Bom|zirah|#4c5640|#343a2c|balap|kunci|kota`],
  ["Pendidikan", `Guru SD|kemeja|#e8d9b0|#5a4630|none|kapur|sekolah
Guru Matematika|kemeja|#4a7ac0|#2a3450|none|kapur|sekolah
Guru Olahraga|olahraga|#e8402a|#20242e|bisbol|bola|stadion
Guru Mengaji|gamis|#f4f0e4|#d8d0bc|peci|buku|sekolah
Guru Seni|apron|#8a5ac0|#3a2a4a|none|kuas|studio
Kepala Sekolah|jas|#3a3040|#231c2a|none|buku|kepsek
Dosen|jas|#5a4a3a|#2e2620|none|laptop|sekolah
Profesor|jubah|#1a2a5a|#10183a|toga|buku|lab
Murid SD|seragam|#f4f4f0|#b8202a|none|buku|sekolah
Murid SMP|seragam|#f4f4f0|#1e3a8a|none|buku|sekolah
Murid SMA|seragam|#f4f4f0|#8a8e98|none|buku|sekolah
Mahasiswa|kaos|#e0a020|#2c3a58|none|laptop|sekolah
Wisudawan|jubah|#17151c|#17151c|toga|buku|sekolah
Pustakawan|kemeja|#7a8a6a|#3a4434|none|buku|sekolah
Guru TK|apron|#f27aa0|#4a6ac0|none|buku|sekolah
Pelatih Pramuka|seragam|#a8804a|#5a3e22|baret|tongkat|hutan
Instruktur Mengemudi|rompi|#3a80c0|#2a2e38|bisbol|tablet|kota
Penjaga Sekolah|kaos|#6a7a50|#3a3a30|bisbol|sapu|sekolah
Guru Bahasa|kemeja|#c04a5a|#2a2430|none|kapur|sekolah
Guru Komputer|kemeja|#28908a|#24303a|none|laptop|lab`],
  ["Kesehatan", `Dokter|jubah|#f6f6f4|#3a5a8a|none|stetoskop|rumahSakit
Dokter Bedah|overall|#2a9a8a|#2a9a8a|perawat|suntik|rumahSakit
Dokter Gigi|jubah|#e8f4f8|#4a7a9a|none|suntik|rumahSakit
Dokter Anak|jubah|#f6f6f4|#c05a8a|none|stetoskop|rumahSakit
Dokter Hewan|jubah|#eef6ea|#4a6a3a|none|stetoskop|rumahSakit
Perawat|seragam|#f4f8fa|#e8eef2|perawat|suntik|rumahSakit
Bidan|seragam|#f0c4d4|#e8aec4|perawat|stetoskop|rumahSakit
Apoteker|jubah|#f4f4f0|#2a6a5a|none|kantong|ruko
Paramedis Ambulans|rompi|#e8e020|#1e3a5a|bisbol|koper|kota
Ahli Gizi|jubah|#f6f6f4|#6a9a3a|none|tablet|restoran
Fisioterapis|olahraga|#38a0c8|#26344a|none|tablet|rumahSakit
Psikolog|jas|#8a7aa0|#4a4058|none|buku|gedung
Ahli Radiologi|jubah|#dfe8f4|#3a4a6a|none|tablet|rumahSakit
Petugas Lab Medis|jubah|#f6f6f4|#5a5a6a|perawat|suntik|lab
Terapis Pijat|seragam|#6a9a8a|#3a5a50|none|nampan|ruko
Optometris|jubah|#f4f6fa|#2a3a6a|none|senter|ruko
Relawan PMI|rompi|#d8202a|#2a2a30|bisbol|koper|kota
Dukun Pijat Kampung|kaos|#7a5a3a|#3a2a1a|blangkon|nampan|rumah
Tukang Jamu|dress|#3a8a4a|#6a3a1a|caping|nampan|pasar
Peneliti Vaksin|jubah|#eef4fa|#1a5a7a|perawat|suntik|lab`],
  ["Kuliner & Dagang", `Tukang Bakso|apron|#e8e0d0|#3a3a40|peci|spatula|kota
Penjual Es|apron|#48b0e0|#2a3a5a|bisbol|nampan|kota
Penjual Es Gerobak|kaos|#e86a3a|#3a3028|caping|nampan|kota
Penjual Nasi Goreng|apron|#c83a2a|#242428|bisbol|spatula|kota
Penjual Sate|kaos|#f4f0e0|#2a2a2a|peci|spatula|pasar
Penjual Siomay|apron|#2a8a5a|#2a2a30|bisbol|nampan|sekolah
Chef Hotel|seragam|#f8f8f6|#2a2a30|koki|spatula|restoran
Pembuat Roti|apron|#d8a860|#5a3a1a|koki|nampan|ruko
Barista|apron|#5a3a2a|#24201c|bisbol|nampan|restoran
Pelayan Restoran|rompi|#181820|#181820|none|nampan|restoran
Pedagang Sayur|dress|#4a8a3a|#5a4a2a|caping|kantong|pasar
Pedagang Buah|kemeja|#e8a020|#3a4a2a|jerami|kantong|pasar
Pedagang Ikan|apron|#2a6a9a|#1e2e3a|bisbol|pancing|pelabuhan
Tukang Daging|apron|#a82a2a|#2a2a30|peci|nampan|pasar
Pemilik Toko|kemeja|#3a6ab0|#2e2a28|none|uang|ruko
Kasir|seragam|#e02a2a|#20242e|bisbol|uang|ruko
Pedagang Kain|gamis|#8a3a8a|#4a1a4a|none|uang|pasar
Penjual Mainan|kaos|#f2c020|#3a5aa0|bisbol|bola|pasar
Penjual Jamu Gendong|dress|#c87a2a|#5a2a1a|caping|nampan|sawah
Pedagang Asongan|kaos|#6a6a72|#3a3a40|jerami|kantong|kota
Juragan Sembako|kemeja|#5a7a4a|#3a3024|peci|uang|ruko
Pedagang Emas|jas|#c8a030|#2a2418|none|uang|ruko
Penjual Bunga|apron|#e85a8a|#4a6a3a|jerami|gunting|ruko
Penjual Martabak|apron|#f0a828|#2a2a34|peci|spatula|kota
Peracik Kopi Keliling|kaos|#4a2e1e|#26201a|bisbol|nampan|kota`],
  ["Teknik & Industri", `Montir Mobil|overall|#2a4a7a|#2a4a7a|bisbol|kunci|bengkel
Montir Motor|overall|#3a3a44|#3a3a44|none|kunci|bengkel
Tukang Las|overall|#4a4a3a|#3a3a2e|balap|palu|bengkel
Insinyur Sipil|rompi|#f2a01a|#3a4250|proyek|peta|gedung
Arsitek|kemeja|#e8e8e4|#2a2e3a|proyek|peta|gedung
Mandor Proyek|rompi|#e8e020|#5a4a32|proyek|tablet|gedung
Tukang Bangunan|kaos|#8a8a80|#4a3e2e|proyek|palu|rumah
Tukang Kayu|apron|#a86a30|#3a2a1a|none|palu|bengkel
Tukang Cat|overall|#e8e4da|#e8e4da|bisbol|kuas|rumah
Teknisi Listrik|overall|#e0a81a|#3a3a40|proyek|kunci|pabrik
Tukang Ledeng|overall|#2a6ab0|#2a6ab0|bisbol|kunci|rumah
Operator Pabrik|seragam|#5a8ab0|#2a3a52|proyek|tablet|pabrik
Insinyur Mesin|rompi|#d85a1a|#2a2e36|proyek|kunci|pabrik
Penambang|overall|#6a5a40|#4a3e2c|proyek|cangkul|hutan
Teknisi Komputer|kemeja|#3a3a4a|#202028|none|laptop|ruko
Tukang AC|rompi|#38b0d0|#24344a|bisbol|kunci|gedung
Pandai Besi|apron|#3a2a22|#241a14|none|palu|bengkel
Tukang Sepatu|apron|#7a4a22|#3a2a1a|peci|palu|ruko
Penjahit|apron|#c04a7a|#3a2a3a|none|gunting|ruko
Teknisi Pesawat|overall|#d8d8d0|#d8d8d0|bisbol|kunci|bandara`],
  ["Transportasi", `Pilot|seragam|#f4f4f0|#18243c|pilot|peta|bandara
Pramugari|seragam|#b81e3a|#701024|pelaut|nampan|bandara
Pramugara|jas|#1e3a6a|#142848|none|nampan|bandara
Nakhoda Kapal|jas|#f4f4f0|#18243c|pelaut|teropong|pelabuhan
Pelaut|seragam|#e8eef8|#1e2e6a|pelaut|teropong|pelabuhan
Masinis|seragam|#2a3a5a|#1c2638|polisi|senter|kota
Sopir Bus|kemeja|#4a7ab0|#2a3040|bisbol|peta|kota
Sopir Truk|kaos|#a84a2a|#3a3430|bisbol|peta|pabrik
Sopir Taksi|kemeja|#48a0d0|#20304a|polisi|uang|kota
Ojek Online|rompi|#1d8a4a|#24282e|balap|tablet|kota
Tukang Becak|kaos|#c83a2a|#4a3a22|caping|uang|pasar
Kusir Delman|kemeja|#6a4a2a|#2a2018|blangkon|tongkat|sawah
Pembalap|overall|#d81e1e|#d81e1e|balap|none|stadion
Pilot Helikopter|overall|#38486a|#38486a|balap|peta|bandara
Petugas ATC|kemeja|#e8e4da|#24344a|none|teropong|bandara
Kurir Paket|seragam|#f08a1a|#2a2e38|bisbol|koper|kota
Awak Tank|overall|#5a6238|#5a6238|balap|peta|hutan
Penyelam|overall|#101a2a|#101a2a|balap|senter|pantai
Astronot|astronot|#eef0f4|#dfe2ea|astronot|tablet|lab
Porter Bandara|seragam|#3a6a4a|#26382c|bisbol|koper|bandara`],
  ["Seni & Hiburan", `Aktor Film|jas|#2a1a22|#18101a|none|buku|studio
Aktris Film|dress|#c81e4a|#8a1030|none|buku|studio
Sutradara|rompi|#4a4038|#22201e|bisbol|mikrofon|studio
Kameramen|kaos|#24242a|#3a3a42|bisbol|kamera|studio
Fotografer|rompi|#8a7a58|#2a2a30|none|kamera|kota
Penyanyi|dress|#8a2ac0|#4a1070|none|mikrofon|studio
Gitaris|kaos|#18181c|#2a3a5a|none|gitar|studio
Penari Tradisional|dress|#d8a020|#a81e1e|mahkota|none|istana
Pelukis|apron|#5a8ac0|#3a2e28|baret|kuas|studio
Pematung|apron|#8a8a84|#3a3a36|none|palu|studio
Komedian|jas|#e8d020|#3a2a6a|none|mikrofon|studio
Pesulap|jas|#1a0e2a|#100820|penyihir|tongkat|studio
Badut|overall|#e83a8a|#30a0e0|penyihir|bola|kota
Penulis|kemeja|#7a5a8a|#2e2638|none|laptop|rumah
Wartawan|rompi|#6a6a4a|#2a2a24|none|mikrofon|kota
Penyiar TV|jas|#2a4a8a|#1a2a52|none|mikrofon|studio
YouTuber|kaos|#e01e1e|#222228|bisbol|kamera|rumah
Desainer Busana|dress|#181820|#2a2a34|none|gunting|ruko
Penata Rias|apron|#e8a0b8|#3a2a3a|none|kuas|studio
Dalang Wayang|jubah|#3a1e10|#24120a|blangkon|tongkat|studio`],
  ["Olahraga", `Pemain Sepak Bola|olahraga|#e02a2a|#f4f4f0|none|bola|stadion
Kiper|olahraga|#e0d020|#1a1a20|bisbol|bola|stadion
Wasit|olahraga|#18181c|#18181c|none|buku|stadion
Pemain Basket|olahraga|#f08a1a|#2a1a5a|none|bola|stadion
Pemain Badminton|olahraga|#1e6ad0|#f4f4f0|none|tongkat|stadion
Pelari|olahraga|#20c0a0|#1a2a3a|none|none|stadion
Perenang|olahraga|#1a8ae0|#10306a|balap|none|pantai
Petinju|olahraga|#c01e1e|#10101a|none|none|studio
Pesilat|jubah|#141418|#141418|blangkon|none|hutan
Atlet Karate|jubah|#f4f4f0|#e8e8e0|none|none|studio
Pemanah|rompi|#3a7a3a|#3a2e20|bisbol|tongkat|stadion
Pembalap Sepeda|olahraga|#d0e020|#18181c|balap|none|kota
Pendaki Gunung|rompi|#c85a1a|#3a4434|bisbol|peta|hutan
Peselancar|olahraga|#30d0d8|#1a4a6a|none|none|pantai
Pelatih Bola|jas|#24344a|#18222e|none|tablet|stadion`],
  ["Alam & Pertanian", `Petani|kaos|#5a6a3a|#3a2e1e|caping|cangkul|sawah
Peternak|overall|#3a6a9a|#3a6a9a|jerami|tongkat|sawah
Nelayan|kaos|#2a5a7a|#2a2a24|caping|pancing|pantai
Tukang Kebun|apron|#4a8a3a|#3a3020|jerami|gunting|rumahMewah
Pencari Kayu|kaos|#7a5030|#2e241a|caping|palu|hutan
Koboi Peternakan|rompi|#6a3a1a|#3a4a6a|koboi|tongkat|sawah
Ahli Botani|rompi|#8aa050|#4a3a24|jerami|buku|hutan
Penjaga Kebun Binatang|seragam|#a89058|#5a4a2a|jerami|nampan|hutan
Ahli Kelautan|overall|#1a6a8a|#10405a|bisbol|teropong|pantai
Ahli Gunung Api|zirah|#8a8a90|#4a4a52|proyek|tablet|hutan
Pawang Hujan|jubah|#2a3a2a|#18241a|blangkon|tongkat|sawah
Pemetik Teh|dress|#2a7a5a|#6a3a2a|caping|kantong|sawah
Penyadap Karet|kaos|#8a7a5a|#3a3424|caping|kantong|hutan
Petani Garam|kaos|#c8c0a8|#4a5a6a|caping|cangkul|pantai
Pemburu Harta Karun|rompi|#9a7a40|#3a2e1a|koboi|peta|hutan`],
  ["Bisnis & Kantor", `Direktur Perusahaan|jas|#141a2a|#141a2a|none|koper|gedung
Manajer|jas|#3a4050|#282c38|none|tablet|gedung
Sekretaris|dress|#2a3a6a|#1a2444|none|buku|gedung
Akuntan|kemeja|#d8e4f0|#2a3040|none|laptop|gedung
Teller Bank|seragam|#0e4a8a|#0a2e5a|none|uang|bank
Bankir|jas|#1a2a22|#101a14|none|koper|bank
Programmer|kaos|#202830|#384050|none|laptop|gedung
Data Analis|kemeja|#4a9a9a|#283444|none|laptop|gedung
Marketing|kemeja|#e06a2a|#2a2a34|none|tablet|gedung
Resepsionis|seragam|#7a1e3a|#4a1024|none|buku|gedung
Office Boy|seragam|#4a90c0|#22303e|none|sapu|gedung
Petugas Kebersihan|overall|#e07a1a|#e07a1a|caping|sapu|kota
Pemulung|kaos|#6a604a|#3a342a|jerami|kantong|kota
Pengusaha Muda|jas|#2a5a8a|#1e3a5a|none|tablet|gedung
Makelar Rumah|jas|#8a2a2a|#2a1a1a|none|koper|rumahMewah
Customer Service|seragam|#2aa06a|#1c4a34|none|tablet|bank
Pegawai Pos|seragam|#e86a10|#3a2a1a|bisbol|kantong|ruko
Notaris|jas|#4a3a2a|#2a2018|none|buku|gedung
Konsultan|jas|#5a5a68|#34343e|none|laptop|gedung
Petugas Sensus|rompi|#2a8ab0|#2a2a34|bisbol|buku|rumah`],
  ["Kerajaan & Fantasi", `Raja|jubah|#a81e2a|#4a0e14|mahkota|pedang|istana
Ratu|dress|#6a1e9a|#3a0e5a|mahkota|none|istana
Pangeran|zirah|#c8a838|#2a3a8a|mahkota|pedang|istana
Putri|dress|#f07ab0|#c04a80|mahkota|none|istana
Ksatria|zirah|#a8b0bc|#4a5260|balap|pedang|istana
Penyihir|jubah|#2a1a5a|#180e3a|penyihir|tongkat|angker
Ninja|jubah|#141420|#141420|ninja|pedang|hutan
Samurai|zirah|#7a1a1a|#1a1a22|blangkon|pedang|istana
Bajak Laut|rompi|#5a1a1a|#24180e|pelaut|pedang|pelabuhan
Superhero|olahraga|#1e50d0|#d01e2a|none|none|kota
Pemburu Hantu|overall|#5a5a3a|#5a5a3a|bisbol|senter|angker
Pelayan Istana|rompi|#2a2030|#18121e|peci|nampan|istana
Pengawal Istana|zirah|#c0a040|#8a1a1a|baret|tongkat|istana
Penasihat Kerajaan|jubah|#1a5a4a|#0e3a2e|sorban|buku|istana
Pertapa Sakti|jubah|#e8e0cc|#c8bc9c|sorban|tongkat|hutan`],
];

export const PROFESSIONS: Profession[] = DATA.flatMap(([category, block]) =>
  block.split("\n").map((line) => {
    const [name, outfit, top, bottom, hat, tool, place] = line.split("|");
    return { id: 0, name, category, outfit: outfit as Outfit, top, bottom, hat: hat as Hat, tool: tool as Tool, place: place as PlaceType };
  }),
).map((p, i) => ({ ...p, id: i }));

export const CATEGORIES = DATA.map((d) => d[0]);

export const professionByName = (name: string) => PROFESSIONS.find((p) => p.name === name) ?? PROFESSIONS[0];

/** dress a base look (face, skin, hair) with a profession uniform */
export function wear(base: Look, p: Profession): Look {
  return { ...base, outfit: p.outfit, top: p.top, bottom: p.bottom, hat: p.hat, tool: p.tool };
}

export function professionLook(p: Profession): Look {
  const r = seeded(p.id * 77 + 5);
  const female = /Pramugari|Aktris|Bidan|Ratu|Putri|Sekretaris|Jamu|Penyanyi|Penari|Perawat|Guru TK|Pemetik|Desainer|Penata|Kain|Sayur/.test(p.name);
  const gender = /Murid/.test(p.name) ? "anak" : female ? "wanita" : "pria";
  const styles = female ? [14, 16, 17, 20, 24, 26, 37, 38] : [0, 1, 3, 4, 10, 11];
  return wear(
    {
      name: p.name, gender, skin: Math.floor(r() * 6), hairStyle: styles[Math.floor(r() * styles.length)],
      hairColor: Math.floor(r() * 4), outfit: "kemeja", top: "#fff", bottom: "#000", hat: "none", tool: "none",
      glasses: r() > 0.82, mustache: !female && gender !== "anak" && r() > 0.82,
    },
    p,
  );
}
