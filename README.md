# NADIN GUSTIANA PUTRI — PERSONAL DIGITAL CV

## Deskripsi Website
Website **Personal Digital CV** milik **Nadin Gustiana Putri** (Mahasiswi D4 Teknik Telekomunikasi Politeknik Negeri Semarang) yang dirancang dengan konsep **Creative Minimalist Premium**. Website ini menampilkan identitas, profil diri, riwayat pendidikan, keahlian teknis maupun nonteknis, pengalaman magang dan organisasi, proyek perkuliahan, sertifikasi, serta informasi kontak profesional melalui email.

## Tujuan Pembuatan
Website ini dibuat sebagai tugas individu sesuai instruksi dosen sekaligus sebagai digital portfolio pribadi untuk memperkenalkan latar belakang akademik, keterampilan, pengalaman, proyek, dan sertifikasi secara profesional dan mudah diakses melalui peramban web.

## Teknologi yang Digunakan
- **HTML5**: Struktur semantik untuk delapan section utama CV (`Personal Profile`, `About Me`, `Education`, `Skills`, `Experience`, `Projects`, `Certificates`, `Contact`).
- **CSS3**: Tata letak modern (Grid & Flexbox), desain responsif desktop hingga mobile, palet warna terang putih/off-white dengan aksen lavender, ungu muda, dan pink pastel, serta animasi transisi yang halus.
- **Vanilla JavaScript**: Navigasi aktif otomatis saat scroll, menu hamburger mobile, animasi kemunculan section (`IntersectionObserver`), modal detail proyek, salin email, dan tombol kembali ke atas.

## Struktur Folder
```text
CV WEBSITE NADIN KEDUA/
├── assets/
│   ├── CV_Nadin_Gustiana_Putri.pdf                                          # File CV PDF untuk fitur Download CV
│   ├── profile nadin.jpeg                                                   # Foto profil asli
│   ├── foto Smart Lamp Berbasis IoT.jpeg                                    # Dokumentasi proyek Smart Lamp
│   ├── foto Perancangan Topologi Jaringan Internet Lab Telkom Timur.jpeg    # Topologi jaringan Lab Telkom Timur
│   ├── foto Network Troubleshooting.jpeg                                    # Dokumentasi proyek Network Troubleshooting
│   ├── Produksi Film Pendek – Belum Tenang.jpeg                             # Visual proyek film pendek
│   └── foto Sistem Pemantauan Kenaikan Debit Air Berbasis Mikrokontroler.jpeg # Dokumentasi proyek IoT debit air
├── css/
│   └── styles.css            # Stylesheet utama (Creative Minimalist Premium)
├── js/
│   └── main.js               # Script interaktivitas website
├── .gitignore                # Daftar file/folder yang diabaikan Git
├── index.html                # Halaman utama website CV
├── README.md                 # Dokumentasi proyek
└── vercel.json               # Konfigurasi deployment statis Vercel
```

## Cara Menjalankan Website Secara Lokal
Karena website ini berbasis HTML, CSS, dan Vanilla JavaScript murni (tanpa backend atau build step), Anda dapat menjalankannya dengan salah satu cara berikut:

1. **Menggunakan Python HTTP Server** (disarankan agar path aset berjalan optimal):
   Buka terminal di dalam folder proyek, lalu jalankan:
   ```bash
   python -m http.server 8000
   ```
   Setelah itu, buka browser dan akses:
   `http://localhost:8000`

2. **Menggunakan Live Server (VS Code)**:
   Buka folder proyek di Visual Studio Code, klik kanan pada `index.html`, lalu pilih **Open with Live Server**.

## Cara Mengunggah Project ke GitHub Public
1. Buat repository baru di GitHub dengan visibilitas **Public** (misalnya: `nadin-personal-digital-cv`), tanpa menambahkan README atau `.gitignore` baru dari GitHub agar tidak terjadi konflik.
2. Buka terminal di folder proyek `CV WEBSITE NADIN KEDUA`, lalu jalankan perintah berikut secara berurutan:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Personal Digital CV Nadin Gustiana Putri"
   git branch -M main
   git remote add origin https://github.com/<username-github-anda>/<nama-repository>.git
   git push -u origin main
   ```

## Cara Melakukan Deployment Menggunakan Vercel
1. Login ke [https://vercel.com](https://vercel.com) menggunakan akun GitHub Anda.
2. Klik **Add New...** → **Project**.
3. Pilih repository GitHub Public yang sudah Anda unggah (`Import`).
4. Pada bagian konfigurasi:
   - **Framework Preset**: pilih **Other** (karena situs statis HTML/CSS/JS).
   - **Build Command**: biarkan kosong.
   - **Output Directory**: biarkan default (`.`).
5. Klik **Deploy** dan tunggu beberapa detik hingga website aktif dengan URL publik `.vercel.app`.
