# Website Multi-page JIC Serang

Website resmi cabang **JIC Serang** (bagian dari **JIC Indonesia** / `https://jicindonesia.com/`).  
Seluruh tautan antar halaman memakai jalur relatif sehingga langsung jalan di **GitHub Pages** dan nanti mudah dihubungkan ke **domain `.com`** tanpa mengubah kode halaman.

## Struktur Folder
```text
jic-serang/
├── index.html          # Beranda utama
├── kerja.html          # Kerja Resmi / SSW + Infografis Alur #1 (8 Langkah)
├── magang.html         # Magang & Ikusei Shuro 2027 + Infografis Alur #2
├── kelas.html          # Belajar Bahasa dari Nol + Infografis Alur #3
├── syarat.html         # Syarat, Ujian & Berkas Berangkat
├── panduan.html        # Panduan Jepang, Kamus Istilah & Tanya Jawab
├── README.md           # Panduan aset & deploy GitHub Pages
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── img/            # Tempat logo JIC Serang & foto kegiatan asli
```

## Cara Mengganti Logo & Foto
1. Siapkan file logo asli **JIC Serang** (misalnya `logo-jic-serang.png`) dan foto dokumentasi kelas (`kelas-1.jpg`, `mensetsu.jpg`, `tryout.jpg`).
2. Simpan semua gambar di dalam folder `assets/img/`.
3. Di tiap file `.html`, ganti `<span class="brand-mark">JIC</span>` dengan:
   `<img src="assets/img/logo-jic-serang.png" alt="Logo JIC Serang" style="height:40px;width:auto;">`
4. Di bagian `#galeri` pada `index.html`, ganti isi kartu `.gallery-item` dengan `<img src="assets/img/kelas-1.jpg" alt="Suasana kelas JIC Serang">`.

## Cara Upload ke GitHub Pages (Termasuk dari HP)
1. Buat repository baru di GitHub (misal `jic-serang`, pilih **Public**).
2. **Jika mengunggah dari HP (Android)**:
   - Buka **Chrome** → login GitHub → ketuk menu titik tiga (`⋮`) di pojok kanan atas → aktifkan **Situs desktop** (*Desktop site*).
   - Buka repository → klik **Add file** → **Upload files**.
   - Unggah keenam file `.html` (`index.html`, `kerja.html`, `magang.html`, `kelas.html`, `syarat.html`, `panduan.html`) serta isi folder `assets/` (`assets/css/style.css` dan `assets/js/main.js`).
   - Scroll ke bawah → klik **Commit changes**.
3. Masuk ke **Settings** → **Pages**.
4. Di bagian **Branch**, pilih `main` dan `/ (root)` → klik **Save**.
5. Tunggu 1–2 menit hingga tautan `https://username.github.io/jic-serang/` aktif.

## Saat Nanti Pindah ke Domain `.com`
1. Beli domain `.com` pilihan Anda (misal `jicserang.com`).
2. Di repository GitHub, buka **Settings** → **Pages** → masukkan nama domain pada **Custom domain** → **Save**.
3. Arahkan DNS (*A Record* / *CNAME*) dari penyedia domain ke GitHub Pages, lalu centang **Enforce HTTPS**.
4. Pada tahap tersebut, baru tambahkan file SEO (`sitemap.xml` & `robots.txt`) dengan alamat domain `.com` resmi Anda.

## Cara Menambah Lowongan Kerja (Job) & Berita / Kegiatan

Website ini sekarang memiliki halaman khusus **`info.html`** dan strip ringkas otomatis di **`index.html`**. Kamu bisa memperbaruinya tanpa mengedit kode HTML:

### Cara 1 — Langsung di GitHub (Paling Cepat & Stabil)
1. Buka repository di **Chrome HP** → aktifkan **Situs desktop**.
2. Masuk ke folder **`data/`** lalu buka **`update.json`**.
3. Klik ikon pensil (**Edit this file**).
4. Salin satu blok di bagian `"jobs"` atau `"news"`, ubah isinya (judul, bidang, lokasi, gaji, `"status": "Buka"` atau `"Tutup"`).
5. Klik **Commit changes** → dalam 1–2 menit perubahan tampil otomatis di beranda & `info.html`.

### Cara 2 — Opsional lewat Google Sheets (dari Aplikasi HP)
1. Buat Google Sheets dengan baris header: `tipe, id, judul, program, bidang, lokasi, gaji, status, batas, catatan, kategori, tanggal, ringkasan, link`.
2. Klik **File → Bagikan → Publikasikan ke web → CSV**, lalu salin link CSV-nya.
3. Tempel link tersebut ke `sheetCsvUrl: ""` di bagian atas **`assets/js/updates.js`**, lalu Commit.
