# BendaharaKu v1.0 — Toko Maju Utama

Aplikasi PWA untuk pencatatan kas organisasi dan kepanitiaan. Dibuat dengan HTML, CSS, JavaScript ES modules, IndexedDB, Web App Manifest, dan Service Worker. Tidak memerlukan server aplikasi atau akun pengguna.

## Fitur
- Dashboard saldo, total pemasukan, dan pengeluaran.
- Tambah, edit, hapus transaksi.
- Kategori, metode pembayaran, tanggal, uraian, dan catatan.
- Pencarian serta filter jenis dan bulan.
- Laporan berdasarkan rentang tanggal.
- Ekspor rincian laporan ke CSV (pemisah titik koma, UTF-8 BOM).
- Backup dan restore seluruh data dalam JSON.
- PWA yang dapat dipasang melalui browser Android saat dihosting pada HTTPS.
- Cache aset untuk penggunaan offline setelah aplikasi dibuka online setidaknya sekali.

## Menjalankan lokal untuk uji coba
Service Worker dan instalasi PWA memerlukan HTTPS atau localhost. Jalankan server statis dari folder ini, misalnya:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000` pada browser. Untuk penggunaan di HP lain, deploy folder ini ke hosting HTTPS statis (misalnya GitHub Pages atau layanan hosting statis sejenis).

## Memasang di Android
1. Buka URL HTTPS aplikasi melalui Google Chrome.
2. Pilih menu Chrome (⋮) > Install app / Tambahkan ke layar utama.
3. Ikuti petunjuk pemasangan.

## Pengujian rumus
Jalankan:

```bash
node test-rumus.mjs
```

## Penyimpanan dan batasan penting
- Data transaksi dan identitas disimpan lokal pada IndexedDB browser/perangkat.
- Tidak ada login, server, sinkronisasi cloud, multiuser, unggah foto bukti, tanda tangan digital, atau aktivasi lisensi otomatis.
- Data tidak dienkripsi secara khusus oleh aplikasi. Lindungi perangkat dan jangan memasukkan data yang sangat rahasia.
- Data tidak otomatis berpindah ke perangkat lain. Backup JSON secara berkala dan simpan di tempat aman.
- Menghapus data situs/browser, reset perangkat, atau kerusakan perangkat dapat menghilangkan data lokal bila tidak ada backup.
- Restore mengganti data lokal saat ini; unduh backup terlebih dahulu.
- Aplikasi ini adalah alat bantu pencatatan kas sederhana, bukan pengganti sistem akuntansi resmi atau persetujuan/otorisasi internal organisasi.

## Isi paket
- `index.html` — struktur antarmuka.
- `styles.css` — desain responsif.
- `app.js` — alur aplikasi dan penyimpanan.
- `finance.js` — fungsi perhitungan.
- `manifest.json`, `sw.js`, `icon.svg` — komponen PWA.
- `test-rumus.mjs` — uji fungsi perhitungan.
