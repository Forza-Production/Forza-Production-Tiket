/* ============ PENGATURAN — ubah di sini ============ */
const CONFIG = {
  film: "Pertunjukan Perdana",      // nama acara (juga tampil di panel admin)
  lokasi: "Aula Utama",
  deskripsi: "Pesan kursi favoritmu langsung dari denah. Kursi yang sudah dibeli otomatis terkunci untuk semua orang.",
  wa: "6281234567890",              // nomor WA panitia (62..., tanpa 0 di depan)
  harga: 25000,                     // harga per kursi
  maxKursi: 6,                      // maksimal kursi per pesanan
  baris: ["A", "B", "C", "D", "E"], // baris kursi
  kolom: 8,                         // jumlah kursi per baris (A1..A8, dst.)
  hari: [
    { id: "sab", nama: "Sabtu",  tgl: "20 Des 2026", pendek: "20/12", sesi: ["10.00", "13.00", "16.00"] },
    { id: "min", nama: "Minggu", tgl: "21 Des 2026", pendek: "21/12", sesi: ["10.00", "13.00", "16.00"] }
  ],
  // Alamat Firebase otomatis diambil dari firebase-config.js
  firebaseUrl: (window.FIREBASE_CONFIG && /^https:\/\/(?!NAMA-PROYEK)/.test(window.FIREBASE_CONFIG.databaseURL || "")) ? window.FIREBASE_CONFIG.databaseURL : ""
};
/* ==================================================== */
