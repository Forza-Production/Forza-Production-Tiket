# Situs Tiket Baru — GitHub Pages + Panel Admin Firebase

File: `index.html` (situs publik), `admin.html` (panel admin), `config.js` (nama acara, jadwal, harga, denah kursi, WA), `firebase-config.js` (isi dengan konfigurasi Firebase), `database.rules.json` (aturan keamanan).

## Cara kerja penyimpanan kursi
Saat pembeli menekan Pesan, setiap kursi dikunci di Firebase secara atomik (kursi yang sudah dipegang orang lain ditolak). Kursi tersimpan permanen di database, lalu tampil terisi seketika di semua perangkat beserta notifikasi "Kursi X sudah terisi". Kursi lain tetap tersedia. Tiket juga disimpan di perangkat pembeli (bagian "Tiket saya"). Admin bisa membatalkan pesanan di panel admin, dan kursinya otomatis kembali tersedia.

## Pemasangan (sama seperti proyek sebelumnya)
1. Firebase Console: buat proyek → Realtime Database (Create database) → Authentication → Email/Password (Enable) → tambah user admin.
2. Project settings → Your apps → Web → salin `firebaseConfig` ke `firebase-config.js`.
3. Realtime Database → Rules → tempel isi `database.rules.json` → Publish.
4. Unggah semua file (termasuk `.nojekyll`) ke repositori GitHub → Settings → Pages → Deploy from a branch → `main` / root.
5. Buka `admin.html`, login. Muncul UID akunmu: tambahkan di Realtime Database `admins` → `UID` = `true`, lalu muat ulang.

Ubah acara, jadwal, harga, dan jumlah kursi (`baris`, `kolom`) cukup di `config.js`.
