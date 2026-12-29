import type { PlaceSpec, PlaceType } from "./places";
import { PROFESSIONS, professionByName, type Profession } from "./professions";
import type { VehicleKind } from "./vehicles";
import { seeded } from "./looks";

export const ACTIONS = [
  "establish", "arrive", "talk", "work", "teach", "study", "sell", "repair", "accuse", "sad", "help", "praise",
  "crime", "chase", "arrest", "investigate", "discover", "drive", "cabin", "confront", "apologize", "celebrate", "ending",
] as const;
export type Action = (typeof ACTIONS)[number];

export type Speaker = "h" | "f" | "v" | "c" | "";

export interface Beat {
  action: Action;
  place: PlaceSpec;
  caption: string;
  speaker: Speaker;
  line: string;
  vehicle: VehicleKind;
}

export const SCENE_SECONDS = 8;
export const FILM_SECONDS = 88;

interface Plot {
  title: string;
  /** fixed profession for the hero, when the plot demands one */
  job?: string;
  vehicle: VehicleKind;
  beats: string;
}

// action|place|caption|speaker|line      place: H home, R mansion, W workplace, T town, or a PlaceType
const PLOTS: Plot[] = [
  { title: "Dituduh Mencuri", vehicle: "mobilPolisi", beats: `establish|T|Pagi yang tenang sebelum badai datang||
work|W|{hero} bekerja sebagai {job} dengan jujur|h|Semangat! Rezeki halal hari ini.
crime|ruko|Diam-diam, {villain} mengambil dompet emas|v|Tidak ada yang lihat...
accuse|T|Warga malah menuduh {hero}!|c|Itu dia pencurinya!
sad|polisi|{hero} dibawa ke kantor polisi|h|Saya bersumpah, bukan saya!
help|polisi|{friend} datang membawa bukti|f|Lihat rekaman kamera ini!
investigate|ruko|Jejak baru ditemukan|f|Pelakunya meninggalkan sidik jari.
chase|T|Pengejaran dimulai!|h|Berhenti, {villain}!
arrest|T|{villain} akhirnya tertangkap|v|Ampun, saya menyesal!
praise|T|Warga meminta maaf dan memuji {hero}|c|Maafkan kami. Kamu hebat!
ending|W|Kebenaran selalu menemukan jalannya|h|Jangan mudah menuduh, ya!` },
  { title: "Pahlawan yang Dipuji", vehicle: "ambulans", beats: `establish|T|Sebuah kota yang sibuk||
work|W|{hero} menjalani hari sebagai {job}|h|Kerja sepenuh hati.
discover|T|Tiba-tiba terdengar teriakan minta tolong|c|Tolong! Tolong!
chase|T|{hero} berlari secepat angin|h|Bertahan, saya datang!
help|T|Dengan berani ia menolong warga|h|Pegang tangan saya!
drive|T|Meluncur ke rumah sakit|f|Cepat, kita hampir sampai!
talk|rumahSakit|Di rumah sakit, semua selamat|f|Kalau tidak ada kamu, entah bagaimana.
praise|T|Seluruh kota memuji keberaniannya|c|Hidup {hero}! Pahlawan kita!
praise|gedung|Penghargaan dari wali kota|c|Teladan untuk kita semua.
celebrate|rumahMewah|Pesta syukuran yang meriah|f|Kamu pantas mendapatkannya.
ending|T|Pahlawan adalah yang mau peduli|h|Terima kasih, semuanya!` },
  { title: "Dibantu Orang Asing", vehicle: "motor", beats: `establish|sawah|Jauh dari kampung halaman||
drive|sawah|Perjalanan {hero} menuju kota|h|Kota, aku datang!
sad|T|Tas dan uangnya hilang di jalan|h|Ya Tuhan, habis semuanya...
talk|T|Semua orang hanya berlalu|c|Maaf, saya buru-buru.
help|M|{friend} menawarkan sepiring makanan|f|Makanlah dulu. Kita cari jalan keluar.
work|W|{friend} mengajari {hero} menjadi {job}|f|Pelan-pelan, pasti bisa.
work|W|Hari demi hari ia makin mahir|h|Aku tidak akan menyerah.
praise|W|Pelanggan pertama sangat puas|c|Bagus sekali kerjanya!
discover|T|Tas yang hilang ditemukan kembali|f|Bukankah ini milikmu?
help|H|Kini giliran {hero} membantu yang lain|h|Ayo, saya bantu.
ending|H|Kebaikan akan terus berputar|h|Terima kasih, {friend}.` },
  { title: "Penjahat yang Bertobat", vehicle: "mobil", beats: `establish|angker|Markas gelap di pinggir kota||
talk|angker|{hero} terjebak bergaul dengan komplotan jahat|v|Ikut kami, uangnya gampang!
crime|bank|Malam itu mereka menyusup ke bank|v|Cepat, ambil semuanya!
drive|T|Kabur dengan mobil di malam hari|h|Ini salah... ini salah!
sad|H|Hati kecilnya tidak tenang|h|Ibu pasti kecewa melihatku.
confront|angker|{hero} melawan {villain}|h|Kembalikan uang itu sekarang!
chase|T|{villain} mencoba melarikan diri|v|Dasar pengkhianat!
arrest|T|Polisi datang tepat waktu|c|Angkat tangan!
apologize|polisi|{hero} menyerahkan diri dan minta maaf|h|Saya siap bertanggung jawab.
work|W|Hidup baru sebagai {job}|h|Sekarang hidupku halal.
ending|W|Tak ada kata terlambat untuk berubah|h|Mulai lagi dari nol.` },
  { title: "Polisi Menangkap Penjahat", job: "Polisi", vehicle: "mobilPolisi", beats: `establish|polisi|Markas kepolisian pukul tujuh pagi||
talk|polisi|Laporan perampokan masuk|f|Komandan, ada perampokan di bank!
drive|T|Sirene meraung membelah kota|h|Semua unit, meluncur!
crime|bank|{villain} membobol brankas|v|Kaya raya aku sekarang!
investigate|bank|{hero} mencari petunjuk|h|Dia belum jauh.
discover|ruko|Persembunyian ditemukan|f|Itu dia, di sana!
chase|T|Kejar-kejaran di jalanan|h|Berhenti! Polisi!
confront|pabrik|Terpojok di gudang tua|v|Jangan mendekat!
arrest|pabrik|Borgol terpasang|h|Anda kami tahan.
praise|polisi|Kenaikan pangkat untuk {hero}|c|Kerja luar biasa!
ending|T|Kota kembali aman|h|Kami siap melayani.` },
  { title: "Hari Pertama Menjadi Murid", job: "Murid SD", vehicle: "bus", beats: `establish|H|Pagi pertama tahun ajaran baru||
talk|H|Ibu menyiapkan bekal|f|Sarapan dulu, {hero}.
drive|T|Naik bus ke sekolah|h|Deg-degan sekali!
arrive|sekolah|Gerbang sekolah terbuka lebar|h|Wah, besar sekali!
study|sekolah|Duduk di kelas bersama teman-teman|c|Selamat pagi, Bu Guru!
accuse|sekolah|Pensil hilang, {hero} dituduh|v|Pasti dia yang ambil!
sad|sekolah|{hero} hampir menangis|h|Aku tidak mengambilnya...
help|sekolah|{friend} menemukan pensil di bawah meja|f|Ini dia, jatuh di bawah meja!
apologize|sekolah|{villain} meminta maaf|v|Maaf ya, aku salah sangka.
praise|sekolah|Nilai seratus di hari pertama|c|Hebat, {hero}!
ending|sekolah|Teman baru, semangat baru|h|Sampai besok, semuanya!` },
  { title: "Guru Mengajar di Kelas", job: "Guru SD", vehicle: "sepeda", beats: `establish|sekolah|Bel sekolah berbunyi||
drive|T|{hero} mengayuh sepeda ke sekolah|h|Anak-anak sudah menunggu.
arrive|sekolah|Kelas penuh dengan murid|c|Selamat pagi, Guru!
teach|sekolah|Pelajaran dimulai di papan tulis|h|Siapa tahu, tujuh kali delapan?
study|sekolah|Murid-murid menyimak dengan serius|c|Lima puluh enam!
confront|sekolah|{villain} membuat keributan|v|Ah, pelajaran membosankan!
talk|kepsek|{hero} mendengarkan keluhannya|h|Ceritakan, ada masalah apa?
help|sekolah|Les tambahan sepulang sekolah|h|Kita belajar bersama, ya.
praise|sekolah|{villain} mendapat nilai terbaik|c|Wah, luar biasa!
apologize|sekolah|Murid berterima kasih kepada gurunya|v|Terima kasih sudah sabar, Guru.
ending|sekolah|Guru adalah pelita dalam gelap|h|Teruslah bermimpi, anak-anak!` },
  { title: "Menjadi Kepala Sekolah", job: "Kepala Sekolah", vehicle: "mobil", beats: `establish|sekolah|Sekolah yang hampir ditutup||
arrive|kepsek|{hero} resmi menjadi kepala sekolah|c|Selamat datang, Bapak Kepala!
investigate|sekolah|Atap bocor dan kursi patah|h|Ini harus diperbaiki.
talk|kepsek|Rapat bersama para guru|f|Dananya tidak cukup.
discover|kepsek|Dana sekolah ternyata digelapkan|h|Ada yang tidak beres di laporan ini.
confront|kepsek|{hero} menegur {villain}|v|Itu bukan urusan Anda!
arrest|sekolah|Pelaku korupsi diamankan|c|Ikut kami sekarang.
work|sekolah|Gotong royong membangun kelas|h|Ayo, semangat!
teach|sekolah|Kelas baru, harapan baru|h|Belajarlah dengan nyaman.
praise|sekolah|Sekolah menjadi juara|c|Terima kasih, Kepala Sekolah!
ending|sekolah|Pemimpin yang jujur mengubah segalanya|h|Untuk masa depan mereka.` },
  { title: "Pedagang Pantang Menyerah", job: "Pemilik Toko", vehicle: "truk", beats: `establish|M|Pasar mulai ramai sejak subuh||
work|M|{hero} membuka lapak dagangan|h|Ayo dibeli, segar-segar!
sad|M|Seharian tidak ada pembeli|h|Sabar... rezeki sudah diatur.
confront|M|Preman {villain} meminta setoran|v|Mana uang keamanan?!
help|M|Para pedagang bersatu membela|f|Kami tidak takut lagi!
arrest|M|{villain} diserahkan ke polisi|c|Jangan ganggu pasar kami!
drive|T|Stok baru datang dengan truk|f|Barang segar sudah tiba!
sell|M|Pembeli antre panjang|c|Saya beli tiga, ya!
work|ruko|Kini punya ruko sendiri|h|Mimpi jadi kenyataan.
celebrate|rumahMewah|Dari lapak kecil menjadi juragan|f|Kamu berhasil!
ending|ruko|Usaha tidak mengkhianati hasil|h|Toko buka, silakan mampir!` },
  { title: "Membuka Bengkel", job: "Montir Motor", vehicle: "motor", beats: `establish|T|Di sudut jalan ada ruko kosong||
talk|ruko|{hero} ingin membuka bengkel|h|Di sini bengkelku akan berdiri.
work|bengkel|Menata alat satu per satu|f|Kunci pas sudah lengkap!
repair|bengkel|Pelanggan pertama datang|c|Motor saya mogok, Mas.
repair|bengkel|{hero} membongkar mesin dengan teliti|h|Ketemu, businya rusak.
drive|T|Motor kembali melaju kencang|c|Wah, seperti baru!
accuse|bengkel|{villain} menyebar fitnah|v|Bengkel ini tukang tipu!
sad|bengkel|Bengkel mendadak sepi|h|Kenapa mereka percaya?
help|bengkel|Pelanggan lama membela|f|Dia montir paling jujur!
praise|bengkel|Bengkel ramai lagi|c|Langganan kami selamanya!
ending|bengkel|Kejujuran adalah modal utama|h|Servis? Silakan masuk!` },
  { title: "Penjual Es yang Ceria", job: "Penjual Es", vehicle: "sepeda", beats: `establish|T|Matahari terik di atas kota||
work|H|{hero} membuat es sejak pagi|h|Gula asli, buah asli!
drive|T|Berkeliling mencari pembeli|h|Es! Es segar!
sell|sekolah|Anak-anak sekolah berkerumun|c|Saya mau es cokelat!
talk|T|{friend} memberi ide rasa baru|f|Coba tambah rasa mangga.
crime|T|{villain} mencuri kotak uang|v|Hehe, punyaku sekarang!
chase|T|Kejar pencuri itu!|h|Kembalikan uang saya!
arrest|T|Warga membantu menangkapnya|c|Kena kamu!
help|T|{hero} malah memberi es pada {villain}|h|Minumlah. Kamu haus, kan?
apologize|T|{villain} menyesal dan ingin bekerja|v|Izinkan saya membantu.
ending|T|Manisnya es, manisnya memaafkan|h|Es segar, siapa mau?` },
  { title: "Es Gerobak Impian", job: "Penjual Es Gerobak", vehicle: "becak", beats: `establish|H|Sebuah rumah sederhana||
talk|H|Ibu sakit, uang obat belum ada|f|Jangan paksakan dirimu.
repair|bengkel|{hero} merakit gerobak bekas|h|Gerobak ini akan jadi rezeki.
work|T|Mendorong gerobak es di terik siang|h|Es dawet, es campur!
sell|M|Pembeli mulai berdatangan|c|Segar sekali!
discover|M|Seorang juragan mencicipi esnya|c|Ini es terenak yang pernah saya minum!
drive|T|Undangan ke pesta besar|f|Kita diundang juragan!
sell|rumahMewah|Melayani tamu di rumah mewah|c|Tambah lagi, dong!
help|rumahSakit|Biaya pengobatan ibu terbayar|h|Ibu harus sehat.
celebrate|ruko|Gerobak menjadi kedai besar|f|Lihat, antreannya panjang!
ending|ruko|Mimpi besar bisa dimulai dari gerobak|h|Terima kasih, Ibu.` },
  { title: "Bakso Legendaris", job: "Tukang Bakso", vehicle: "motor", beats: `establish|T|Senja turun, aroma kuah menguar||
work|H|{hero} meracik bumbu rahasia|h|Resep warisan kakek.
sell|T|Ting ting ting! Bakso lewat|c|Bang, bakso dua mangkok!
talk|T|{friend} selalu jadi pelanggan setia|f|Kuahnya juara!
accuse|T|Fitnah bahwa baksonya berbahaya|v|Jangan beli! Baksonya palsu!
sad|H|Gerobak tak lagi laku|h|Apa salah saya?
investigate|lab|Bakso diuji di laboratorium|f|Hasilnya bersih dan sehat!
confront|T|Kebohongan {villain} terbongkar|h|Kenapa kamu memfitnah?
apologize|T|{villain} mengaku iri|v|Maaf, saya iri daganganmu laris.
sell|restoran|Kini membuka restoran bakso|c|Antreannya sampai ujung jalan!
ending|restoran|Rasa jujur tidak bisa dipalsukan|h|Silakan, masih hangat!` },
  { title: "Penyelamatan di Samudra", job: "Nakhoda Kapal", vehicle: "kapalFerry", beats: `establish|pelabuhan|Peluit kapal berbunyi panjang||
arrive|pelabuhan|Penumpang naik ke kapal|h|Selamat datang di kapal kami!
drive|pelabuhan|Kapal membelah lautan biru|f|Indah sekali lautnya.
cabin|pelabuhan|Di anjungan, kapten mengawasi|h|Jaga haluan.
discover|pelabuhan|Radar menangkap sinyal darurat|f|Kapten, ada perahu tenggelam!
drive|pelabuhan|Putar haluan, penuh tenaga|h|Kita selamatkan mereka!
help|pantai|Korban ditarik ke tempat aman|h|Pegang pelampungnya!
cabin|pelabuhan|Korban dirawat di kabin|c|Terima kasih, Kapten.
praise|pelabuhan|Disambut meriah di dermaga|c|Kapten pahlawan!
celebrate|pantai|Syukuran di tepi pantai|f|Semua selamat!
ending|pelabuhan|Laut luas, hati lebih luas|h|Sampai pelayaran berikutnya.` },
  { title: "Misi Udara Rahasia", job: "Pilot Jet Tempur", vehicle: "jetTempur", beats: `establish|bandara|Pangkalan udara dalam siaga||
talk|bandara|Perintah misi diterima|f|Waktu kita hanya satu jam.
arrive|bandara|{hero} berjalan menuju pesawat|h|Saya siap.
cabin|bandara|Mesin dinyalakan di kokpit|h|Menara, minta izin lepas landas.
drive|bandara|Melesat menembus awan|f|Target terdeteksi!
confront|bandara|{villain} menghadang di udara|v|Kamu tidak akan lewat!
drive|hutan|Manuver berbahaya di atas hutan|h|Pegang erat!
help|hutan|Sandera berhasil dievakuasi|h|Ayo, helikopter sudah menunggu.
arrest|bandara|{villain} ditangkap saat mendarat|c|Permainan selesai.
praise|bandara|Medali kehormatan|c|Misi sukses, Penerbang!
ending|bandara|Langit kembali damai|h|Pulang ke rumah.` },
  { title: "Misteri Rumah Angker", vehicle: "mobil", beats: `establish|angker|Rumah tua yang ditakuti warga||
talk|T|Warga bercerita tentang suara aneh|c|Jangan ke sana, angker!
drive|angker|{hero} dan {friend} tetap datang|f|Aku merinding...
arrive|angker|Pintu berderit terbuka|h|Halo? Ada orang?
investigate|angker|Senter menyapu lorong gelap|h|Jejak kaki ini masih baru.
discover|angker|Bayangan putih melintas!|f|Han... hantuuu!
chase|angker|Mereka mengejar bayangan itu|h|Tunggu!
confront|angker|Ternyata {villain} yang menyamar|v|Rumah ini milikku!
arrest|angker|Penipu harta warisan tertangkap|c|Sandiwaramu selesai.
praise|T|Warga lega dan berterima kasih|c|Kalian pemberani!
ending|angker|Yang paling seram adalah keserakahan|f|Tapi... tadi itu siapa lagi?` },
  { title: "Dari Miskin Menjadi Kaya", vehicle: "mobilMewah", beats: `establish|sawah|Gubuk kecil di tepi sawah||
sad|H|Atap bocor, beras habis|h|Besok kita harus bisa makan.
talk|H|Pesan ibu selalu diingat|f|Jujur itu harta, Nak.
work|W|Bekerja keras sebagai {job}|h|Tidak ada jalan pintas.
accuse|W|Diremehkan dan dihina|v|Orang miskin mana bisa sukses!
discover|T|Menemukan koper penuh uang|h|Ini bukan milik saya.
help|R|Ia mengembalikannya pada pemiliknya|f|Kamu jujur sekali!
praise|gedung|Diangkat menjadi orang kepercayaan|c|Selamat, Pak Direktur!
drive|T|Pulang dengan mobil mewah|h|Ibu, lihat aku sekarang.
apologize|R|{villain} datang meminta pekerjaan|v|Maafkan kesombongan saya.
ending|R|Roda kehidupan terus berputar|h|Tetaplah rendah hati.` },
  { title: "Persahabatan Sejati", vehicle: "sepeda", beats: `establish|sekolah|Dua sahabat sejak kecil||
talk|T|Berjanji selalu bersama|f|Sahabat selamanya?
drive|sawah|Bersepeda menyusuri desa|h|Selamanya!
work|W|Dewasa, {hero} menjadi {job}|h|Aku sudah sampai di sini.
confront|T|Salah paham memisahkan mereka|f|Kamu sudah berubah!
sad|H|Hari-hari terasa sepi|h|Aku rindu sahabatku.
discover|rumahSakit|Kabar: {friend} jatuh sakit|c|Dia butuh bantuan.
chase|T|{hero} berlari tanpa pikir panjang|h|Tunggu aku!
help|rumahSakit|Menemani sampai sembuh|h|Aku di sini.
celebrate|pantai|Tertawa bersama di pantai|f|Terima kasih sudah kembali.
ending|pantai|Sahabat tidak pernah benar-benar pergi|h|Selamanya.` },
  { title: "Juara Lomba", vehicle: "bus", beats: `establish|stadion|Turnamen tahunan akan dimulai||
talk|H|{hero} bertekad ikut|h|Aku akan bawa pulang piala.
work|stadion|Latihan tanpa kenal lelah|f|Sekali lagi, kamu bisa!
confront|stadion|{villain} meremehkan|v|Kamu? Menang? Mimpi!
sad|stadion|Kaki terkilir saat latihan|h|Sakit... apa sudah berakhir?
help|stadion|{friend} membalut kakinya|f|Istirahat, lalu bangkit.
drive|T|Berangkat ke arena final|c|Semangat!
chase|stadion|Perlombaan sengit!|c|Ayo {hero}, ayo!
praise|stadion|Juara pertama!|c|Juara! Juara!
apologize|stadion|{villain} memberi selamat|v|Kamu memang hebat.
ending|stadion|Menang adalah bangkit sekali lagi|h|Piala ini untuk kalian!` },
  { title: "Si Jago Merah", job: "Pemadam Kebakaran", vehicle: "pemadam", beats: `establish|T|Malam yang tampak biasa||
talk|polisi|Alarm kebakaran meraung|f|Ruko di pusat kota terbakar!
drive|T|Mobil pemadam meluncur|h|Buka jalan!
discover|ruko|Api membumbung tinggi|c|Masih ada orang di dalam!
arrive|ruko|{hero} masuk menembus asap|h|Saya masuk sekarang.
help|ruko|Menggendong korban keluar|h|Tahan napas, pegang saya.
investigate|ruko|Ada bekas bensin di lantai|f|Ini disengaja.
chase|T|Pelaku pembakaran kabur|h|Jangan lari!
arrest|T|{villain} diamankan|v|Saya disuruh orang...
praise|T|Warga memberi hormat|c|Terima kasih, pahlawan api!
ending|T|Keberanian adalah takut yang tetap melangkah|h|Siaga 24 jam.` },
  { title: "Pelayaran Pulang Kampung", vehicle: "kapalPesiar", beats: `establish|gedung|Lima tahun merantau di kota||
work|W|{hero} menabung sebagai {job}|h|Sedikit lagi cukup.
talk|H|Telepon dari kampung|f|Ibu rindu, pulanglah.
drive|T|Menuju pelabuhan|h|Akhirnya pulang!
arrive|pelabuhan|Kapal besar sudah menanti|c|Naik, naik!
drive|pelabuhan|Berlayar di bawah langit luas|h|Angin laut ini...
cabin|pelabuhan|Di dalam kapal, mengenang masa kecil|f|Apa kabar rumah, ya?
help|pelabuhan|Membantu nenek membawa barang|h|Sini saya bawakan, Nek.
arrive|sawah|Sawah hijau menyambut|h|Aku pulang!
celebrate|H|Pelukan hangat keluarga|c|Selamat datang di rumah!
ending|sawah|Sejauh apa pun, rumah selalu memanggil|h|Aku tak akan lupa.` },
  { title: "Pengkhianatan di Kantor", vehicle: "mobilMewah", beats: `establish|gedung|Menara kaca di jantung kota||
work|gedung|{hero} bersinar di perusahaan|h|Proyek ini harus sempurna.
talk|gedung|{villain} pura-pura menjadi teman|v|Percayakan saja padaku.
crime|gedung|Dokumen rahasia dicuri|v|Selamat tinggal kariermu.
accuse|gedung|{hero} dituduh membocorkan data|c|Kamu dipecat!
sad|T|Berjalan sendirian di tengah kota|h|Semua kerja kerasku...
help|H|{friend} menemukan salinan bukti|f|Aku simpan semua rekamannya.
confront|gedung|Kebenaran dibuka di ruang rapat|h|Lihat siapa pelakunya!
arrest|gedung|{villain} digiring keluar|v|Ini belum berakhir!
praise|gedung|{hero} diangkat menjadi pemimpin|c|Kami minta maaf, Pak Pimpinan.
ending|gedung|Integritas tidak bisa dibeli|h|Kita mulai lagi, dengan jujur.` },
  { title: "Anak yang Hilang", vehicle: "helikopter", beats: `establish|M|Pasar penuh sesak||
talk|M|Sekejap saja, anak itu hilang|f|Anakku! Di mana anakku?
help|polisi|{hero} memimpin pencarian|h|Tenang, kami akan menemukannya.
investigate|M|Sandal kecil tertinggal|h|Dia ke arah sana.
drive|hutan|Pencarian dari udara|f|Lihat ke tepi hutan!
investigate|hutan|Menyusuri hutan dengan senter|h|Dik! Di mana kamu?
confront|angker|{villain} ternyata menyembunyikannya|v|Pergi dari sini!
arrest|angker|Penculik dibekuk|c|Jangan bergerak!
help|angker|Anak itu ditemukan selamat|h|Sudah aman sekarang.
celebrate|H|Pelukan haru ibu dan anak|f|Terima kasih banyak!
ending|H|Jaga mereka, karena mereka dunia kita|h|Tetap waspada, ya.` },
  { title: "Perburuan Harta Karun", vehicle: "kapalBajakLaut", beats: `establish|pantai|Sebuah peta kuno ditemukan||
discover|H|Peta menunjuk pulau misterius|h|Ini peta harta karun!
talk|pelabuhan|Membentuk awak kapal|f|Aku ikut berlayar!
drive|pantai|Layar terkembang|h|Menuju pulau!
crime|pantai|{villain} merebut peta|v|Hartanya milikku!
chase|hutan|Berkejaran di hutan pulau|f|Dia ke arah gua!
investigate|hutan|Teka-teki batu dipecahkan|h|Tiga langkah ke timur.
confront|angker|Duel di reruntuhan|v|Serahkan petinya!
discover|istana|Peti emas terbuka!|f|Luar biasa...
help|sawah|Harta dipakai membangun desa|h|Untuk kita semua.
ending|pantai|Harta sejati adalah kebersamaan|h|Petualangan berikutnya menanti!` },
  { title: "Perang Demi Perdamaian", job: "Tentara", vehicle: "tank", beats: `establish|hutan|Perbatasan dalam bahaya||
talk|H|Berpamitan pada keluarga|f|Kembalilah dengan selamat.
arrive|pelabuhan|Armada bersiap di dermaga|h|Untuk negeri!
drive|hutan|Tank bergerak maju|c|Maju bersama!
investigate|hutan|Mengintai posisi lawan|h|Mereka menawan warga.
confront|pabrik|Berhadapan dengan {villain}|v|Kalian tak akan menang!
chase|pabrik|Serbuan penyelamatan|h|Lindungi warga!
help|pabrik|Tawanan dibebaskan|h|Ikuti saya, kalian aman.
arrest|pabrik|Pemimpin penyerang menyerah|v|Aku menyerah.
praise|T|Parade kemenangan damai|c|Selamat datang, pahlawan!
ending|H|Perdamaian adalah kemenangan sejati|h|Aku sudah pulang.` },
  { title: "Hantu Penjaga Warung", job: "Satpam", vehicle: "sepeda", beats: `talk|ruko|Bunyi aneh dari dapur warung|h|Suara apa itu... jangan-jangan hantu!
talk|T|{friend} menitipkan warung teh|f|Bimo, malam ini jaga warung ya!
teach|ruko|Rencana menjaga warung semalam|f|Kalau ada bunyi, jangan panik dulu.
discover|ruko|Gagal 1: lari kesandung kursi|h|Aduh! Kursinya yang nakal!
repair|ruko|Gagal 2: senter jatuh dan mati|h|Yah... senternya jatuh!
confront|ruko|Gagal 3: pintu terkunci, warga membantu|v|Tenang Bimo, kami temani.
investigate|ruko|Memeriksa dapur langkah demi langkah|h|Aku periksa pelan-pelan...
sad|T|{hero} hampir menyerah di depan warung|h|Aku sudah tidak kuat lagi...
teach|ruko|{friend} menulis 3 langkah di papan warung|f|Dengarkan, nyalakan lampu, buka pelan.
celebrate|ruko|Ternyata kucing menjatuhkan panci!|c|Hahaha, hantunya kucing warung!
ending|T|Terima kasih, warga lorong!|h|Terima kasih, warga lorong! Jangan lupa subscribe!` },
  { title: "Satpam Patroli dan Kunci yang Hilang", job: "Satpam", vehicle: "sepeda", beats: `discover|kota|Gerbang pos roboh sendiri tengah malam|h|Astaga! Gerbangnya roboh sendiri!
talk|kota|{friend} datang membawa teh|f|Dodi, minum teh dulu, jangan panik!
teach|kota|{villain} memberi rencana patroli|v|Patroli semua gerbang, periksa satu-satu!
investigate|kota|Gagal 1: kunci pos hilang|h|Aduh... kuncinya hilang ke mana?
help|kota|Gagal 2: pagar terkunci, warga memberi tangga|c|Pakai tangga ini, Dodi, pelan-pelan!
repair|kota|Gagal 3: senter mati saat patroli|h|Yah... senternya mati lagi!
work|kota|Memperbaiki engsel dan rantai gerbang|h|Engsel kukencangkan, rantai kupasang.
sad|kota|{hero} merasa gagal menjaga kampung|h|Aku gagal menjaga kampung ini...
teach|kota|{villain} menulis 3 langkah di papan pos|v|Periksa, kunci, lalu catat. Ingat ya!
celebrate|kota|Kunci ketemu di kantong jaket sendiri|c|Hahaha! Kuncinya di kantongmu sendiri!
ending|kota|Terima kasih, warga kampung!|h|Terima kasih semuanya! Jangan lupa subscribe!` },
];

export const plotForJob = (name: string) => PLOTS.findIndex((p) => p.job === name);

export const NUANCES = ["Drama Hangat", "Thriller Seram"] as const;
export const IDEA_TOTAL = PLOTS.length * PROFESSIONS.length * NUANCES.length;
export const PLOT_TITLES = PLOTS.map((p) => p.title);

export interface Idea {
  number: number;
  plot: number;
  nuance: number;
  profession: Profession;
  title: string;
  vehicle: VehicleKind;
}

/** idea number 1..IDEA_TOTAL */
export function ideaFromNumber(n: number): Idea {
  const i = Math.max(0, Math.min(IDEA_TOTAL - 1, Math.floor(n) - 1));
  const plot = i % PLOTS.length;
  const rest = Math.floor(i / PLOTS.length);
  const p = PLOTS[plot];
  const nuance = Math.floor(rest / PROFESSIONS.length);
  // plots with a fixed job keep it; the other jobs colour the supporting cast / workplace
  const profession = PROFESSIONS[rest % PROFESSIONS.length];
  const heroJob = p.job ? professionByName(p.job) : profession;
  const twist = p.job && profession.name !== p.job ? ` (bersama ${profession.name})` : "";
  return { number: i + 1, plot, nuance, profession, vehicle: p.vehicle, title: `${p.title} — ${heroJob.name}${twist} · ${NUANCES[nuance]}` };
}

export const ideaNumber = (plot: number, professionId: number, nuance: number) =>
  nuance * PROFESSIONS.length * PLOTS.length + professionId * PLOTS.length + plot + 1;

export function heroProfession(idea: Idea) {
  const job = PLOTS[idea.plot].job;
  return job ? professionByName(job) : idea.profession;
}

export interface Names {
  hero: string;
  friend: string;
  villain: string;
}

export function buildBeats(idea: Idea, names: Names, styleOverride?: number, vehicleOverride?: VehicleKind): Beat[] {
  const r = seeded(idea.number * 13 + 3);
  const style = styleOverride ?? Math.floor(r() * 5);
  const job = heroProfession(idea);
  const spooky = idea.nuance === 1;
  const fill = (s: string) =>
    s.replace(/\{hero\}/g, names.hero).replace(/\{friend\}/g, names.friend).replace(/\{villain\}/g, names.villain).replace(/\{job\}/g, job.name);
  const rows = PLOTS[idea.plot].beats.split("\n");
  return rows.map((row, i) => {
    const [action, place, caption, speaker, line] = row.split("|");
    const type = (place === "H" ? "rumah" : place === "R" ? "rumahMewah" : place === "M" ? "pasar" : place === "T" ? "kota" : place === "W" ? job.place : place) as PlaceType;
    const inner: Action[] = ["talk", "teach", "study", "work", "repair", "sad", "discover", "investigate", "apologize"];
    const openAir: PlaceType[] = ["kota", "pasar", "pantai", "sawah", "hutan", "pelabuhan", "bandara", "stadion"];
    const inside = action !== "establish" && action !== "drive" && action !== "arrive" && inner.includes(action as Action) && !openAir.includes(type);
    const classroom = type === "sekolah" && ["study", "teach", "accuse", "sad", "help", "apologize", "praise", "confront"].includes(action);
    // Aturan visual: tanpa latar cuaca merah/kuning menyakitkan mata.
    // Hanya terang siang cerah (0) atau malam biru lembut berlampu (2).
    let mood = i < 3 ? 0 : i < 9 ? 2 : 0;
    if (spooky) mood = 2;
    if (idea.plot === 25) mood = 2; // Hantu Penjaga Warung: semalam, lorong malam biru lembut
    if (idea.plot === 26) mood = 2; // Satpam Patroli: malam biru lembut enak ditonton
    if (type === "angker") mood = spooky ? 3 : 2;
    return {
      action: action as Action,
      place: { type, style, mood, inside: inside || classroom || type === "kepsek" },
      caption: fill(caption),
      speaker: (speaker || "") as Speaker,
      line: fill(line || ""),
      vehicle: vehicleOverride ?? PLOTS[idea.plot].vehicle,
    };
  });
}

