Folder Aset Gambar SBM Kontraktor (CV. Singo Bangun Mandiri)
============================================================

Letakkan file gambar asli klien di folder ini, lalu sesuaikan path di `src/data/sbmData.ts`:

1. Logo Brand:
   - Simpan file logo dengan nama: `logo-sbm.png`
   - Website otomatis menampilkan `/images/logo-sbm.png` (dan menampilkan badge fallback "SBM" jika file belum ada).

2. Foto Hero (Opsional):
   - Contoh nama file: `hero-rumah.jpg`
   - Ubah `SITE_CONFIG.heroImage` di `src/data/sbmData.ts` menjadi `/images/hero-rumah.jpg`.

3. Foto Portofolio Proyek:
   - Contoh nama file: `proyek-1.jpg` sampai `proyek-6.jpg`
   - Ubah properti `image` pada masing-masing item di `PORTFOLIO_ITEMS` di `src/data/sbmData.ts` menjadi `/images/proyek-1.jpg`, dst.
