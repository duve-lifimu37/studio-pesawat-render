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
import type { Pose } from "./lamaran-character";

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
