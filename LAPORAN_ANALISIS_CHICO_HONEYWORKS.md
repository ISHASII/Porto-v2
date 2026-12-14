# LAPORAN ANALISIS MENDALAM: CHiCO with HoneyWorks Official Website & Audit Komparasi Proyek

Dokumen ini berisi hasil studi teknis mendalam terhadap website resmi **CHiCO with HoneyWorks** ([chicoxxx.com](https://www.chicoxxx.com/)), arsitektur sistem, struktur halaman, aset visual, serta audit komparasi detail terhadap website clone lokal di repository ini (**Portofolio-new**).

---

## 1. Ringkasan & Identitas Sistem Asli

* **Domain Resmi:** `https://www.chicoxxx.com/`
* **Entitas Pengelola:** Sony Music Entertainment Japan (SMEJ) & MusicRay'n Inc.
* **Konsep Desain:** Dual Persona Artist Brand.
  * **CHiCO with HoneyWorks (`cwhw`):** Tema Pink Pastel (`--color-pink: #f16da5`), nuansa manis khas HoneyWorks, logo berornamen pita.
  * **CHiCO Solo Project (`chico`):** Tema Sky Blue (`--color-blue: #5bb5de`), nuansa pop modern, logo minimalis.
* **Arsitektur Teknis Asli:**
  * **CMS & Data Source:** Dynamic JSONP/REST API dari Sony Music Japan (`https://www.sonymusic.co.jp/json/v2/artist/...`).
  * **Animasi Vektor:** `snap.svg-min.js` untuk *continuous morphing* jalur SVG (hati & garis gelombang).
  * **Slider Engine:** `Swiper.js` untuk Hero Key Visual, Movie 3D Coverflow (`slidesPerView: 1.7`), dan Topic Banner (vertikal di desktop, horizontal di smartphone).
  * **Maskot Interaktif:** Cookie-based alternate character switch (`btn_pagetop_img.png` & `btn_pagetop_img2.png`) dengan teks melayang (`btn_pagetop_txt.png`).

---

## 2. Bedah Seluruh Halaman di Web Resmi

```mermaid
flowchart TD
    Home["Top / Beranda (/)"] --> Info["Information (/information/)"]
    Home --> Disco["Discography (/discography/)"]
    Home --> Live["Live (/live/)"]
    Home --> Media["Media (/media/)"]
    Home --> Movie["Movie (/movie/)"]
    Home --> Profile["Profile (/profile/)"]
    
    Info --> InfoDetail["Detail Berita (/information/detail?id=...)"]
    Live --> LiveDetail["Detail Tur (/live/detail/?liveid=...)"]
    Disco --> DiscoModal["Modal Tracklist & Toko CD"]
    Movie --> VideoModal["Modal Player YouTube"]
```

### A. Top / Beranda (`/`)
1. **Hero Key Visual (Hero KV):**
   * Center artwork berukuran responsif dengan sudut lengkung 36px dan bayangan halus.
   * Switcher persona artis di pojok kiri bawah foto (`btn_kv_cwhw_1.jpg` dan `btn_kv_chico_1.jpg`).
   * Dua background morphing SVG: jalur hati meliuk (`deco_heart`) dan garis gelombang (`deco_line`).
   * Menu navigasi vertikal di kiri bawah (`is-pc`).
   * Slider Topic Banner di kanan bawah (`is-pc` bergeser vertikal, di mobile horizontal).
   * Tombol prompt scroll interaktif bertuliskan *SCROLL*.
2. **Information Feed (Section):**
   * Judul berupa gambar tipografi artistik: `/assets/img/ttl/ttl_info.png`.
   * Menampilkan 4 artikel berita teratas dengan indikator ikon hati SVG dan logo persona artis.
   * Tombol link *MORE ViEW* menuju halaman `/information/`.
3. **Movie Feed (Section):**
   * Judul berupa gambar: `/assets/img/ttl/ttl_movie.png`.
   * Swiper slider dengan efek 3D (slide tengah 100% fokus, slide kiri dan kanan terlihat sebagian dengan skala 0.85).
   * Tombol panah navigasi kiri/kanan menggunakan `/assets/img/arrow_pager.png`.
   * Klik slide memicu pop-up YouTube modal.
4. **Live Event Feed (Section):**
   * Judul berupa gambar: `/assets/img/ttl/ttl_live.png`.
   * Pill capsule warna-warni untuk nama tur konser, diikuti daftar jadwal venue dan tanggal (`date` + `youbi`).
5. **Footer:**
   * Tombol share media sosial (Twitter/X, Facebook, LINE).
   * Link resmi ke `honeyworks.jp`.
   * Maskot karakter interaktif di pojok kanan bawah yang mengantar scroll mulus kembali ke atas.

### B. Information (`/information/` & `/information/detail`)
* Header menggunakan gambar `/assets/img/ttl/ttl_info.png`.
* Tiga tab filter persona: `ALL`, `CHiCO with HoneyWorks`, dan `CHiCO`.
* Setiap baris berisi: ikon hati, logo artis bersangkutan, format tanggal `YYYY/MM/DD`, tag kategori (`LiVE`, `RELEASE`, `MEDIA`, `INFO`), dan judul pengumuman.
* Halaman detail memuat konten rincian pengumuman, link tiket, serta banner lampiran bila tersedia.

### C. Discography (`/discography/`)
* Header menggunakan gambar `/assets/img/ttl/ttl_disco.png`.
* Tab filter persona: `ALL`, `CHiCO with HoneyWorks`, dan `CHiCO`.
* Kartu cover jaket album/single dengan aspect ratio 1:1.
* Klik cover memunculkan modal overlay kustom (`m-modal-custom`):
  * Jaket resolusi tinggi.
  * Tipe rilis (Single / Album / Digital Single) dan tanggal rilis.
  * Tracklist nomor dan judul lagu lengkap.
  * Tombol pembelian CD Sony Music Shop (`cd=70007967`).

### D. Live / Event (`/live/`)
* Header menggunakan gambar `/assets/img/ttl/ttl_live.png`.
* Pengelompokan berdasarkan judul tur atau festival musik.
* Menampilkan venue konser (gedung/aula), area (provinsi/kota), tanggal, serta hari dalam kanji Jepang (`日`, `土`, dsb.).

### E. Movie (`/movie/`)
* Header menggunakan gambar `/assets/img/ttl/ttl_movie.png`.
* Grid 2 kolom kartu video YouTube resolusi tinggi (`maxresdefault.jpg`).
* Tombol play overlay `/assets/img/btn_play_arrow.png` dengan efek hover zoom.
* Klik video memicu modal pemutar video YouTube responsif.

### F. Profile (`/profile/`)
* Header menggunakan gambar `/assets/img/ttl/ttl_prof.png`.
* Biografi deskriptif profil CHiCO dan kolaborasi HoneyWorks.
* Linimasa **HiSTORY** vertikal yang merangkum pencapaian penting sejak audisi Utakatsu 2014, konser Budokan, hingga era solo.

### G. Media (`/media/`)
* Header menggunakan gambar `/assets/img/ttl/ttl_media.png`.
* Menampilkan jadwal penampilan di Radio (misal: All Night Nippon), TV (misal: MUSIC FAIR), Majalah Musik, dan Web Interview.

---

## 3. Matriks Komparasi: Kondisi Saat Ini vs Web Asli

| Elemen / Fitur | Web Asli (chicoxxx.com) | Web Lokal Anda Sekarang | Status & Catatan |
| :--- | :--- | :--- | :--- |
| **Gambar Judul Halaman** | Gambar font grafis resmi (`ttl_info.png`, `ttl_movie.png`, `ttl_live.png`, `ttl_disco.png`, `ttl_prof.png`, `ttl_media.png`) | Folder `public/assets/img/ttl/` saat ini **KOSONG** (0 file). Menggunakan tag teks manual `<span>INFORMATiON</span>`. | ⚠️ **Kurang Aset** |
| **Maskot Page-Top** | Dua karakter maskot bergantian via cookie (`btn_pagetop_img.png` & `btn_pagetop_img2.png`) + teks melayang `btn_pagetop_txt.png` | Hanya ada 1 gambar maskot (`btn_pagetop_img.png`), tidak ada teks melayang dan tidak ada pergantian karakter. | ⚠️ **Kurang Interaksi & Aset** |
| **Ikon Media Sosial** | Aset PNG transparan asli (`sns_dl.png`, `sns_cd.png`, `sns_music.png`, `sns_toybox.png`, `sns_tw.png`, `sns_line.png`, `sns_ig.png`) | Menggunakan ikon SVG inline modern. | ℹ️ **Alternatif Bagus** (Bisa dipertahankan atau diganti PNG jika ingin 100% autentik) |
| **Animasi Background SVG** | Jalur SVG hati & gelombang berombak terus-menerus (*infinite morph loop*) menggunakan `Snap.svg`. | Vektor SVG statis di `BackgroundDeco.tsx` (tidak meliuk-liuk). | ⚠️ **Kurang Animasi** |
| **Struktur Body Class Subhalaman** | Beranda memakai `<body class="is-top">`. Subhalaman memakai `<body>` biasa sehingga layout & header otomatis pas tanpa hack inline style. | `<body className="is-top">` di-hardcode di `layout.tsx` untuk seluruh rute, sehingga subhalaman butuh inline style `marginTop: '140px'`. | ⚠️ **Perlu Refactor Ringan** |
| **Loading Transition** | Terdapat elemen `<div class="c-loader"></div>` yang menangani transisi masuk layar pembuka (*ready* -> *load* -> *in-load*). | Logika kelas ada di context, namun elemen tag `.c-loader` belum dipasang di `RootLayout`. | ⚠️ **Minor** |
| **Topic Banner di Hero KV** | Di layar PC (>900px) bergeser secara **vertikal (atas-bawah)**; di layar HP bergeser horizontal. | Bergeser secara horizontal di semua resolusi. | ℹ️ **Minor Difference** |
| **Carousel Movie** | Swiper 3D coverflow dengan preview slide kanan-kiri yang mulus saat di-drag atau diklik panah. | React state slider dengan preview statis 3 kartu. | ℹ️ **Fungsional, bisa di-polish** |
| **Sumber Data Konten** | Live feed JSONP dari API resmi Sony Music Japan (selalu up-to-date otomatis). | Static mock data lokal di `src/data/mockData.ts`. | ℹ️ **Mock Data Bersih, API bisa diintegrasikan** |

---

## 4. Rincian Aset File yang Perlu Ditambahkan

Berikut daftar berkas yang perlu disalin / diunduh ke dalam direktori `public/`:

### A. Folder `public/assets/img/ttl/` (Wajib untuk kemiripan visual 1:1)
1. `ttl_info.png` — Judul grafis artistik untuk halaman / section Information
2. `ttl_movie.png` — Judul grafis artistik untuk halaman / section Movie
3. `ttl_live.png` — Judul grafis artistik untuk halaman / section Live
4. `ttl_disco.png` — Judul grafis artistik untuk halaman / section Discography
5. `ttl_prof.png` — Judul grafis artistik untuk halaman / section Profile
6. `ttl_media.png` — Judul grafis artistik untuk halaman / section Media

### B. Folder `public/assets/img/` (Pelengkap interaksi)
1. `btn_pagetop_txt.png` — Tulisan *"PAGE TOP"* melayang di atas maskot
2. `btn_pagetop_img2.png` — Pose variasi maskot kedua untuk logika random / toggle
3. `arrow_pager.png` — Panah navigasi slider movie asli
4. `btn_play_arrow.png` — Tombol segitiga play asli untuk thumbnail movie

---

## 5. Rencana Aksi Penyempurnaan (Action Plan)

### Tahap 1: Restorasi Aset Visual
* Unduh aset judul `ttl_*.png` dari server chicoxxx.com ke `public/assets/img/ttl/`.
* Unduh `btn_pagetop_txt.png` dan `btn_pagetop_img2.png`.
* Ganti teks judul `<span>` di seluruh komponen dengan tag gambar `<img src="/assets/img/ttl/ttl_*.png" alt="..." />` dengan kelas bawaan `c-main__title`.

### Tahap 2: Standardisasi Layout & Body Class Next.js
* Gunakan hook `usePathname()` di `src/app/layout.tsx` atau wrapper client:
  * Jika berada di beranda (`/`): pasang kelas `is-top`.
  * Jika berada di subhalaman (`/information`, `/discography`, dll.): jangan gunakan kelas `is-top`, aktifkan header secara permanen, dan hapus inline style `marginTop: '140px'` yang redundan.
* Pasang elemen `<div className="c-loader" />` sebelum header di `RootLayout`.

### Tahap 3: Maskot Switcher & Animasi Footer
* Tambahkan state acak atau pembacaan cookie pada `Footer.tsx` untuk menampilkan `btn_pagetop_img.png` atau `btn_pagetop_img2.png`.
* Pasang label `btn_pagetop_txt.png` di atas karakter.

### Tahap 4: Background Morphing Effect
* Tambahkan animasi interpolasi CSS keyframes atau SVG stroke dash/path transition di `BackgroundDeco.tsx` agar garis hati dan ombak memiliki efek dinamis hidup meliuk-liuk lembut seperti web aslinya.

### Tahap 5: Integrasi Live API Sony Music Japan (Nilai Tambah Tertinggi)
* Buat API route handler atau service helper di Next.js untuk menarik data langsung dari:
  * `https://www.sonymusic.co.jp/json/v2/artist/chico/information/...`
  * `https://www.sonymusic.co.jp/json/v2/artist/cwhw/information/...`
* Dengan ini, website clone Anda akan memiliki kemampuan istimewa: **selalu terupdate otomatis secara real-time** dengan rilisan dan kabar terbaru CHiCO.
