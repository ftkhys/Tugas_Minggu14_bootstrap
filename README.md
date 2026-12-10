# Tugas Minggu 14 — Integrasi Komponen, Bootstrap 5 & jQuery Legacy

**Mata kuliah:** Pemrograman Web I (INF2511) · Sub-CPMK10.1.1
**Nama:** Fatkha Yashila Rahimah **NIM:** 60225099 **Kelas:** D
**Tautan repository:** https://github.com/ftkhys/Tugas_Minggu14_bootstrap

Modul ES6 + Fetch dari Minggu 13 diintegrasikan ke satu halaman Bootstrap 5.
Konten dasar tetap terbaca tanpa JavaScript, empat state memakai `data-state` dan `aria-live`,
dan satu halaman pembanding memakai jQuery legacy.

## Cara menjalankan

Seluruh pustaka ada di `vendor/` (offline). Jalankan dari folder `demo`:

```bash
python3 -m http.server 8014
# halaman modern : http://localhost:8014
# halaman jQuery : http://localhost:8014/jquery-legacy.html
```

## Pemenuhan instruksi tugas

| # | Instruksi | Bukti |
|---|-----------|-------|
| 1 | Integrasi modul JS proyek UMKM ke satu halaman Bootstrap 5 tanpa konflik | `index.html` memuat satu entry `js/app.js` (modul) yang mengimpor `api.js` dan `ui.js`; tanpa variabel global |
| 2 | Min. 3 utilitas + 2 komponen Bootstrap | tabel di bawah (9 utilitas, 5 komponen) |
| 3 | Konten dasar terbaca saat JS dimatikan | `#daftar-statik` di HTML + `<noscript>`; bukti `docs/uji-js-dimatikan.png` |
| 4 | Empat state dengan `data-state` dan `aria-live` | `aturStatus()` di `js/ui.js`; tabel state di bawah |
| 5 | Tabel perbandingan 6 operasi DOM modern vs jQuery | bagian "Tabel perbandingan" di bawah (juga ada di `jquery-legacy.html`) |
| 6 | Repository, screenshot state, cuplikan Console | folder `docs/` + tautan di atas |

## Utilitas dan komponen Bootstrap yang dipakai

| Kelas | Jenis | Dipakai untuk |
|-------|-------|---------------|
| `container`, `py-3`, `py-4`, `my-3` | utilitas (layout/spacing) | lebar konten dan jarak antar bagian |
| `d-flex`, `flex-wrap`, `gap-2` | utilitas (flexbox) | deretan tombol responsif |
| `row`, `g-3`, `col-md-6`, `col-xl-4` | grid | kartu produk 1/2/3 kolom sesuai lebar layar |
| `h-100`, `shadow-sm` | utilitas | tinggi kartu seragam + bayangan tipis |
| `d-none` | utilitas | menyembunyikan daftar statik setelah data termuat |
| `btn`, `btn-primary`, `btn-outline-*` | komponen | tombol aksi |
| `card`, `card-body`, `card-title` | komponen | kartu produk |
| `badge`, `text-bg-primary` | komponen | label kategori |
| `alert`, `alert-info/secondary/success/danger` | komponen | tampilan empat state |
| `collapse` + `data-bs-toggle` | komponen interaktif | panel petunjuk, tanpa listener JS tambahan |

CSS kustom (`css/style.css`) dimuat setelah Bootstrap dan hanya menambah identitas visual (warna, border kartu, `:focus-visible`).

## Pembagian peran lapisan

| Lapisan | Berkas | Isi |
|---------|--------|-----|
| HTML | `index.html` | struktur semantik, label/aria, daftar statik, `<template id="tpl-kartu">` |
| CSS | `vendor/bootstrap.min.css` → `css/style.css` | tata letak + identitas visual |
| JavaScript | `js/api.js`, `js/ui.js`, `js/app.js` | fetch + cek respons, render kartu, empat state, event |

Render memakai `<template>`, `textContent`, `classList`, `dataset`, dan `replaceChildren()` — tidak ada `innerHTML`.

## Empat state

| State | Cara memicu | Tampilan | `data-state` | `aria-live` / `role` | Bukti |
|-------|-------------|----------|--------------|----------------------|-------|
| loading | saat permintaan berjalan | alert info "Memuat produk…", `aria-busy` pada grid | `loading` | polite / status | `docs/state-1-loading.png` |
| success | muat normal | 6 kartu + alert hijau, daftar statik disembunyikan | `success` | polite / status | `docs/state-2-success.png` |
| empty | **Uji data kosong** | alert abu-abu, daftar statik muncul kembali | `empty` | polite / status | `docs/state-3-empty.png` |
| error | **Uji error 404** | alert merah "HTTP 404" | `error` | assertive / alert | `docs/state-4-error.png` |

Loading hanya terlihat sekejap di server lokal; untuk melihatnya lama, pakai DevTools → Network → **Slow 3G**.

## Tabel perbandingan: DOM modern vs jQuery legacy

| No | Operasi | DOM modern (`index.html`, `js/ui.js`, `js/app.js`) | jQuery legacy (`js/jquery-legacy.js`) | Catatan |
|----|---------|------------------------------------------------------|----------------------------------------|---------|
| 1 | Seleksi | `document.querySelector("#id")` / `querySelectorAll` | `$("#id")` | jQuery lebih ringkas, terutama di browser lama |
| 2 | Kelas | `el.classList.add("aktif")` / `.remove()` | `$el.addClass("aktif")` / `.removeClass()` | `className =` akan mengganti seluruh kelas |
| 3 | Event | `el.addEventListener("click", fn)` | `$el.on("click", fn)` | pasang sekali saat inisialisasi, bukan di dalam fungsi render |
| 4 | Data | `await fetch(url)` + `res.json()` | `$.getJSON(url).done(fn)` | `fetch` tidak melempar error untuk 404, jadi cek `res.ok` |
| 5 | Teks | `el.textContent = teks` | `$el.text(teks)` | hindari `innerHTML` untuk data dari pengguna |
| 6 | Mengosongkan | `el.replaceChildren()` | `$el.empty()` | lebih aman dan jelas dibanding `innerHTML = ""` |

## Refleksi keputusan teknis

Proyek baru memakai DOM modern karena `querySelector`, `classList`, `fetch`, dan `addEventListener` sudah
didukung semua browser terbaru, sehingga tidak perlu menambah pustaka (satu ketergantungan lebih sedikit,
ukuran halaman lebih kecil, dan tidak ada risiko versi pustaka usang). Kode DOM modern juga lebih mudah
diuji karena berupa modul ES6 biasa yang bisa diimpor terpisah. jQuery masih relevan saat memelihara proyek
lama yang sudah memakainya (misalnya plugin atau tema yang bergantung pada `$`), karena menulis ulang
seluruhnya berisiko dan mahal; di situ yang penting adalah memahami padanannya, bukan menganggap jQuery "kuno".

## Audit mutu (diperiksa lewat DevTools)

| Pemeriksaan | Hasil |
|-------------|-------|
| `id` ganda | tidak ada |
| atribut `onclick` | tidak ada (seluruh event lewat `addEventListener`) |
| `style=""` inline pada HTML | tidak ada. Atribut `style` kosong yang muncul sesaat saat panel collapse dibuka ditambahkan oleh Bootstrap, bukan dari HTML kita |
| listener ganda | tidak ada: satu klik **Muat ulang** = satu permintaan, tetap 6 kartu |
| Console saat muat normal | bersih (tanpa error) |
| Console saat uji 404 | hanya `GET .../tidak-ada.json 404` yang disengaja (`docs/console.txt`) |

## Lembar observasi

| No | Langkah / state | Aksi | Output aktual | Sesuai? |
|----|-----------------|------|---------------|---------|
| 1 | 1.5 Integrasi | Muat halaman | 6 kartu Bootstrap, status success, daftar statik tersembunyi | Ya |
| 2 | 1.5 Integrasi | Klik Lihat detail | "Kopi Robusta 250 g — Rp35.000" tampil di `#detail-produk` | Ya |
| 3 | 1.6 Audit | Cek id dan onclick | tidak ada id ganda, tidak ada onclick | Ya |
| 4 | 2.1 Dasar | JS dimatikan | dua item `#daftar-statik` tetap terbaca, halaman rapi | Ya |
| 5 | 2.2 success | Klik Muat ulang | 6 kartu, "6 produk berhasil dimuat." | Ya |
| 6 | 2.2 empty | Klik Uji data kosong | 0 kartu, daftar statik muncul kembali | Ya |
| 7 | 2.2 error | Klik Uji error 404 | alert merah "HTTP 404 File not found…" | Ya |
| 8 | 2.3 Legacy | Klik Muat dengan jQuery | Console "jQuery versi: 3.7.1", 6 kartu via `$.getJSON` | Ya |
