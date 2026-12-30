// ============================================================
// PRESET EMOSI DALAM — SKILL ADEGAN LAMARAN (nine 2026-12-30,
// referensi Shorts emosi anak takut ditinggal; versi ORISINAL
// kita, jangan salin tokoh/dialog referensi persis).
//
// TEKNIK EMOSI (pelajari caranya):
// 1. Pemicu kecil: satu tindakan sepele orang dewasa (mis. foto
//    keluarga diturunkan dari dinding) — penonton paham, tokoh
//    anak juga paham, tanpa ada yang menjelaskan.
// 2. Reaksi diam membeku: anak berhenti, menatap, tidak langsung
//    menangis. Diamnya yang menyakitkan.
// 3. Tindakan menunjukkan luka lama: anak mengambil benda yang
//    sudah lama disiapkan/disembunyikan (tas kecil di bawah
//    kasur) — detail benda bercerita: ia sudah lama takut hari
//    ini datang. Tunjukkan, jangan jelaskan dengan dialog.
// 4. Benda kesayangan: boneka/benda kecil dipeluk erat di dada,
//    jadi pegangan emosi dan fokus close-up.
// 5. Kalimat bisik polos: satu kalimat pendek pelan, polos,
//    tidak menuduh — justru itu yang menghancurkan hati.
// 6. Reaksi orang dewasa luluh: berhenti, mata berkaca, lalu
//    memeluk. Penutup hangat tanpa ceramah.
// Aturan main: emosi naik BERTAHAP (diam -> berkaca -> bibir
// gemetar -> air mata jatuh -> bisik), tidak langsung menangis
// keras; jeda hening 1-2 detik sebelum bisik; zoom close-up
// wajah (alis sedih naik tengah, mata berkaca, hidung kerut
// menahan tangis, bibir gemetar); cahaya lembut hangat; suara
// pelan dekat, tanpa musik latar, bunyi ruangan kecil saja
// (geser foto, resleting tas, napas).
// ============================================================
import type { Pose } from "../app/src/film/character";

export type NamaEmosiDalam = "takutDitinggal" | "sedihDalam" | "malu" | "marahDitahan" | "bahagiaHaru";

export interface PresetEmosi {
  nama: NamaEmosiDalam;
  pemicuKecil: string;
  reaksiDiam: string;
  detailBenda: string;
  bendaKesayangan: string;
  bisikPolos: string; // contoh orisinal, ganti sesuai cerita
  reaksiLuluh: string;
  kamera: string;
  cahaya: string;
  suara: string;
  pose: Partial<Pose>;
}

export const PRESET_EMOSI_DALAM: Record<NamaEmosiDalam, PresetEmosi> = {
  takutDitinggal: {
    nama: "takutDitinggal",
    pemicuKecil: "orang dewasa menurunkan foto keluarga / membereskan kamar tanpa bicara",
    reaksiDiam: "anak membeku di pintu, menatap foto, tangan berhenti di udara",
    detailBenda: "anak mengambil tas kecil yang sudah lama disembunyikan di bawah kasur — ia sudah lama bersiap ditinggal",
    bendaKesayangan: "boneka kelinci/benda kecil dipeluk erat dua tangan di dada",
    bisikPolos: "contoh orisinal: \"Bonekanya... boleh ikut aku, ya?\" (bisik, tidak menuduh)",
    reaksiLuluh: "ibu berhenti, mata berkaca, berlutut sejajar anak, memeluk erat",
    kamera: "close-up zoom wajah anak push-in pelan, insert tas+foto, reaksi close-up ibu",
    cahaya: "lembut hangat sore, wajah terang terbaca, tidak gelap",
    suara: "hening 1-2 detik, bisik pelan dekat, bunyi resleting/geser foto, tanpa musik",
    pose: { emosi: "takutDitinggal", alis: "sedih", hidung: "kerut", mouth: "flat", lids: 0.35, head: [0.22, 0, 0.06], lean: 0.14, hipY: 0.84 },
  },
  sedihDalam: {
    nama: "sedihDalam",
    pemicuKecil: "kursi kosong / piring ekstra yang tidak sengaja disiapkan",
    reaksiDiam: "menatap kursi kosong, senyum hilang perlahan",
    detailBenda: "menyimpan benda peninggalan di saku, diusap ibu jari",
    bendaKesayangan: "foto/sapu tangan digenggam",
    bisikPolos: "contoh: \"Tadi aku hampir manggil namanya lagi.\"",
    reaksiLuluh: "keluarga diam, satu orang duduk di sebelah tanpa bicara",
    kamera: "close-up wajah + insert benda, jeda hening",
    cahaya: "lembut hangat, bayangan halus",
    suara: "pelan, napas terdengar, tanpa musik",
    pose: { emosi: "sedihDalam", alis: "sedih", hidung: "kerut", mouth: "flat", lids: 0.4, head: [0.18, 0, 0] },
  },
  malu: {
    nama: "malu",
    pemicuKecil: "nama dipanggil di depan banyak orang / hasil karya ditunjukkan",
    reaksiDiam: "membeku, mata turun, tangan meremas ujung baju",
    detailBenda: "kertas hasil karya dilipat kecil-kecil di tangan",
    bendaKesayangan: "ujung baju/topi ditarik menutupi sebagian wajah",
    bisikPolos: "contoh: \"Jangan dilihat dulu... jelek.\"",
    reaksiLuluh: "mentor berlutut sejajar, memuji satu detail kecil yang bagus",
    kamera: "close-up wajah menunduk, reaksi mentor",
    cahaya: "terang lembut",
    suara: "bisik kecil, ruangan hening sesaat",
    pose: { emosi: "malu", alis: "sedih", mouth: "flat", lids: 0.55, head: [0.3, 0.15, 0] },
  },
  marahDitahan: {
    nama: "marahDitahan",
    pemicuKecil: "dituduh tanpa didengar / janji dilanggar lagi",
    reaksiDiam: "rahang mengeras, napas cuping hidung kembang, tidak berteriak",
    detailBenda: "tangan mengepal di atas meja, kertas diremas pelan",
    bendaKesayangan: "tidak ada — tangan kosong mengepal justru bercerita",
    bisikPolos: "contoh: \"Aku dengar. Tapi tolong dengar aku juga.\" (pelan, tegas)",
    reaksiLuluh: "lawan bicara terdiam, sadar, minta maaf",
    kamera: "close-up wajah push-in, insert kepalan tangan",
    cahaya: "terang tegas, kontras lembut",
    suara: "suara rendah ditahan, jeda sebelum bicara",
    pose: { emosi: "marahDitahan", alis: "marah", hidung: "kembang", mouth: "flat", lids: 0.3, head: [0.08, 0, 0] },
  },
  bahagiaHaru: {
    nama: "bahagiaHaru",
    pemicuKecil: "namanya disebut sebagai yang terpilih / pintu dibuka orang yang dirindukan",
    reaksiDiam: "membeku tidak percaya, mata berkaca sambil senyum",
    detailBenda: "surat/hadiah kecil digenggam dua tangan, dibaca ulang",
    bendaKesayangan: "surat/foto ditempel di dada",
    bisikPolos: "contoh: \"Beneran... aku?\"",
    reaksiLuluh: "keluarga bersorak lalu memeluk bergantian",
    kamera: "close-up wajah berkaca-senyum, tarik ke kelompok",
    cahaya: "cerah hangat",
    suara: "hening sesaat lalu tawa haru, tanpa musik",
    pose: { emosi: "bahagiaHaru", alis: "senang", mouth: "grin", lids: 0.15, head: [-0.06, 0, 0.05] },
  },
};

/** Pose siap pakai preset emosi dalam (gabung dengan posisi adegan). */
export function poseEmosiDalam(nama: NamaEmosiDalam, dasar: Partial<Pose> = {}): Partial<Pose> {
  return { ...PRESET_EMOSI_DALAM[nama].pose, ...dasar, emosi: nama };
}

// ============================================================
// 11 EKSPRESI LENGKAP + BAJU BERLAYER (nine 2026-12-30 spec wajib)
// "Ekspresinya lengkap: malu merona, tidur, jatuh cinta, gugup
// berkeringat, kaget, galak, tertawa, menangis, tekad, sombong,
// sedih. Bajunya berlayer: seragam, cardigan, jaket denim, sweater
// vest, hoodie, jas, toga. Kameranya medium close-up, wajah besar
// di frame, potongan tiap 2 sampai 4 detik, punch-in saat emosi."
// Visual di mesin karakter (Pose.ekspresi / Pose.layer):
// merona pipi besar, mata terpejam tidur, mata hati berbinar jatuh
// cinta, tetes keringat gugup, mata lebar alis naik kaget, alis
// galak berkerut, tertawa gigi grin, air mata jatuh menangis,
// alis+rahang tekad dagu tegak, dagu naik alis curiga sombong,
// alis sedih ujung dalam naik. Layer di atas motif baju, bentuk+
// detail beda (kerah/badge/dasi seragam, bukaan+kancing cardigan,
// saku dada denim, V-neck sweater vest, tudung+kantong hoodie,
// lapel jas, selempang emas+topi toga), anti-kembar antar pemeran.
// Kamera: medium close-up default wajah besar (zoom berani
// camera-settings.ts), potongan 2-4 detik dialog biasa, reaksi
// 1,5-2,5 detik, punch-in/push-in dalam saat emosi memuncak.
// ============================================================
export const EKSPRESI11 = [
  { id: "maluMerona", nama: "Malu merona", visual: "pipi merona besar, alis sedih lembut, mata sayu, senyum kecil" },
  { id: "tidur", nama: "Tidur", visual: "mata terpejam penuh, kepala menunduk miring, mulut rileks" },
  { id: "jatuhCinta", nama: "Jatuh cinta", visual: "mata hati pink berbinar berdenyut, pipi merona, grin bahagia" },
  { id: "gugupBerkeringat", nama: "Gugup berkeringat", visual: "tetes keringat meluncur di dahi/pelipis, alis naik, mulut o" },
  { id: "kaget", nama: "Kaget", visual: "mata lebar, alis naik tinggi, mulut o, hidung kembang" },
  { id: "galak", nama: "Galak", visual: "alis berkerut ke dalam, mata menyipit, mulut datar tegas" },
  { id: "tertawa", nama: "Tertawa", visual: "grin gigi terlihat, mata menyipit senang, pipi merona ringan" },
  { id: "menangis", nama: "Menangis", visual: "air mata jatuh perlahan, alis sedih, bibir gemetar, hidung kerut" },
  { id: "tekad", nama: "Tekad", visual: "alis tegas, dagu tegak, mulut datar rapat, tatapan lurus" },
  { id: "sombong", nama: "Sombong", visual: "dagu naik, satu alis curiga naik, mata sayu, grin miring" },
  { id: "sedih", nama: "Sedih", visual: "alis ujung dalam naik, mata sayu berkaca, mulut datar turun" },
] as const;
export const LAYER_BAJU = [
  { id: "seragam", nama: "Seragam", detail: "kerah, badge nama emas, epaulet, dasi" },
  { id: "cardigan", nama: "Cardigan", detail: "bukaan depan, kancing, saku bawah, rajut cokelat" },
  { id: "jaketDenim", nama: "Jaket denim", detail: "kerah lipat, saku dada, kancing perak, biru denim" },
  { id: "sweaterVest", nama: "Sweater vest", detail: "V-neck kemeja dalam, rib bawah, garis depan" },
  { id: "hoodie", nama: "Hoodie", detail: "tudung belakang leher, kantong kanguru, tali depan" },
  { id: "jas", nama: "Jas", detail: "lapel, kemeja putih, dasi, pocket square" },
  { id: "toga", nama: "Toga", detail: "jubah hitam, selempang emas diagonal, topi toga+rumbai" },
] as const;

// ============================================================
// POLA EKSPRESI+CERITA REFERENSI SHORTS (nine 2026-12-30, link
// youtube shorts fM2y8DbE294; pelajari POLANYA saja, versi
// ORISINAL kita — jangan salin tokoh/dialog/kejadian persis).
// Pola: cewek hanya berani pacaran di angkot karena bapaknya
// galak; tiap pagi cowok bayar ongkos kursi kosong di sebelahnya;
// ajakan tonton sampai akhir cari kucing; pertanyaan akhir
// nikah dulu atau mapan dulu.
// Yang dipelajari untuk skill film kita:
// 1. Hook premis lucu-sedih 1 kalimat detik 1-3 sambil adegan
//    nyata berjalan (bukan judul teks).
// 2. Pengorbanan kecil BERULANG tiap hari (bayar kursi kosong)
//    = bukti cinta tanpa dialog besar; detail kecil berulang
//    yang sama jadi payoff emosional di akhir.
// 3. Penghalang jelas satu tokoh: bapak galak (ekspresi galak
//    alis berkerut) vs pasangan malu merona/jatuh cinta/gugup
//    berkeringat/kaget, bergantian cepat medium close-up wajah
//    besar, punch-in saat emosi, potongan 2-4 detik (reaksi
//    1,5-2,5), tertawa/menangis/tekad/sombong/sedih sesuai beat.
// 4. Benda/detail pencarian kecil (kucing) = alasan tonton
//    sampai akhir + loop; sebut di awal, bayar di akhir.
// 5. Pertanyaan komentar akhir dua pilihan yang membelah
//    penonton (nikah dulu atau mapan dulu) = CTA komentar.
// Pakai seperlunya di film kita: premis 1 kalimat, pengorbanan
// kecil berulang, detail berulang jadi payoff, ekspresi 11
// bergantian cepat, pertanyaan dua pilihan di penutup.
// ============================================================
export const POLA_SHORTS_EKSPRESI = {
  hook: "premis lucu-sedih 1 kalimat detik 1-3 sambil adegan nyata",
  pengorbananKecilBerulang: "tindakan kecil sama tiap hari jadi bukti cinta + payoff akhir",
  penghalang: "satu tokoh galak jelas vs pasangan malu merona/jatuh cinta/gugup",
  ekspresiBergantian: "malu merona, jatuh cinta, gugup berkeringat, kaget, galak, tertawa, menangis, tekad, sombong, sedih — medium close-up wajah besar, punch-in emosi, potongan 2-4 detik",
  detailPencarian: "benda/hewan kecil dicari penonton sampai akhir, dibayar di payoff",
  pertanyaanAkhir: "dua pilihan membelah komentar (mis. nikah dulu atau mapan dulu)",
  orisinal: "pola saja, jangan salin tokoh/dialog/kejadian referensi persis",
} as const;
