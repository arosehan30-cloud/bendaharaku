# Publikasi BendaharaKu di GitHub Pages

## Isi folder
File `index.html`, `app.js`, `styles.css`, `manifest.json`, `sw.js`, `finance.js`, dan `icon.svg` harus berada langsung di root repository (bukan di dalam subfolder lain).

## Langkah publikasi
1. Masuk ke https://github.com dan login.
2. Buat repository baru bernama `bendaharaku`.
3. Pilih **Public** agar GitHub Pages gratis dapat digunakan.
4. Unggah seluruh isi folder ini ke root repository. Pastikan `index.html` terlihat pada halaman utama repository.
5. Buka **Settings → Pages**.
6. Pada **Build and deployment**, pilih **Deploy from a branch**.
7. Pilih branch `main` dan folder `/(root)`, lalu tekan **Save**.
8. Tunggu proses deployment selesai. Alamat biasanya `https://USERNAME.github.io/bendaharaku/`.
9. Buka alamat tersebut melalui Chrome Android. Pilih menu ⋮ → **Install app** atau **Tambahkan ke layar utama** jika tersedia.

## Pemeriksaan setelah publikasi
- Buka dashboard dan catat transaksi simulasi.
- Pastikan saldo berubah sesuai transaksi.
- Uji edit dan hapus transaksi.
- Uji laporan periode dan ekspor CSV.
- Uji backup JSON, lalu pulihkan di sesi uji terpisah.
- Tutup dan buka kembali aplikasi; pastikan data lokal masih tersedia.
- Uji mode pesawat setelah aplikasi pernah dibuka online.

## Batasan dan keamanan
- Aplikasi menyimpan data secara lokal di browser/perangkat. Tidak ada akun, server, atau sinkronisasi cloud.
- Backup JSON berisi data transaksi dalam bentuk yang dapat dibaca. Simpan di tempat aman dan jangan bagikan sembarangan.
- Versi ini belum menyediakan enkripsi khusus untuk data lokal. Jangan gunakan untuk menyimpan data keuangan yang sangat rahasia sebelum ada peningkatan keamanan.
- Menghapus data situs/browser atau mengganti perangkat dapat menghilangkan data yang belum di-backup.
- Link GitHub Pages bersifat publik. Siapa pun yang mengetahui URL dapat membuka aplikasi; data pengguna tetap berada di browser masing-masing.
- Uji aplikasi di perangkat sasaran sebelum dijual. Jangan mengiklankan fitur yang belum tersedia.

## Catatan
GitHub Pages hanya meng-host file statis. Ia tidak menyediakan login, database bersama, sinkronisasi, atau pemrosesan pembayaran aplikasi.
