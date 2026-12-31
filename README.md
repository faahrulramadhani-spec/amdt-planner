# amdt-planner

Cangkang aplikasi (PWA) untuk planner konten Social Media Management Perumda Air Minum Danum Taka. Halaman ini menampilkan planner Google Apps Script layar penuh dan membuatnya dapat diinstal dengan logo Danum Taka. Planner dikunci PIN; kode sumbernya ada di repo terpisah yang privat.

- `index.html`: bingkai ke planner (ganti alamat `/exec` di sini bila deployment Apps Script berubah).
- `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png`, `sw.js`: berkas agar bisa diinstal.
- Syarat di sisi Apps Script: `doGet` memakai `.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)`, lalu deployment diberi Versi baru.
