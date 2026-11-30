# Struktur Folder Frontend

Dokumentasi ini menjelaskan struktur direktori dan fungsi masing-masing file pada folder `frontend/` untuk website **Melana Andespal Properti**.

## Tech Stack Utama
- **Framework**: React (`19.1.0`) + Vite (`7.0.0`)
- **Routing**: `react-router-dom` (`7.6.3`)
- **Styling**: Tailwind CSS (`4.3.2`) via `@tailwindcss/vite`
- **Icons**: `lucide-react`
- **Notifikasi**: `sonner`
- **HTTP Client**: `axios` / `fetch`

## Skrip NPM (`package.json`)
- `npm run dev` — Menjalankan server pengembangan Vite.
- `npm run build` — Membuild aplikasi untuk produksi ke folder `dist/`.

---

## Cara Pemasangan & Menjalankan Prototipe

### 1. Prasyarat
Pastikan sudah terpasang di komputer Anda:
- **Node.js** (disarankan versi LTS terbaru) dan **npm** (biasanya sudah termasuk saat install Node.js).
- **Git** (jika mengambil kode dari repository).

Cek instalasi dengan perintah:
```bash
node -v
npm -v
```

### 2. Clone Repository (jika dari GitHub)
```bash
git clone https://github.com/arkansakti/Antarmuka-Web-PT.MelanaAndespalProperty.git
cd Antarmuka-Web-PT.MelanaAndespalProperty
```
*(Jika Anda sudah berada di folder `frontend/` secara lokal, langsung lanjut ke langkah berikutnya.)*

### 3. Pasang Dependency
Jalankan perintah berikut di dalam folder `frontend/`:
```bash
npm install
```
Perintah ini akan mengunduh semua dependency yang tercatat di `package.json` dan `package-lock.json` (seperti React, Vite, Tailwind CSS, React Router, Lucide Icons, Axios, dan Sonner) ke folder `node_modules/`.

### 4. Jalankan Server Development
```bash
npm run dev
```
Setelah berjalan, buka URL lokal yang tampil di terminal (default Vite: `http://localhost:5173`).

### 5. Build untuk Produksi (Opsional)
```bash
npm run build
```
Hasil build statis akan dibuat otomatis di folder `dist/`.

> **Catatan Mode Prototipe (Tanpa Backend):**
> Aplikasi frontend ini dapat langsung dijalankan tanpa menyalakan server backend. Jika backend (`http://localhost:8000`) belum aktif, daftar properti akan otomatis menggunakan data dummy dari `src/mock.js`, dan tombol login **Admin** di navbar tetap dapat masuk ke `/admin` dalam mode frontend.

---

## Pohon Direktori

```text
frontend/
├── index.html                          # Entry HTML utama untuk Vite & React
├── package.json                        # Daftar dependensi dan skrip npm
├── package-lock.json                   # Lockfile versi dependensi npm
├── vite.config.js                      # Konfigurasi bundler Vite
└── src/
    ├── main.jsx                        # Entry point JavaScript (render <App /> ke DOM)
    ├── App.jsx                         # Konfigurasi router utama dan LanguageProvider
    ├── App.css                         # Stylesheet khusus komponen App
    ├── index.css                       # Stylesheet global & konfigurasi Tailwind CSS
    ├── mock.js                         # Data dummy properti & informasi perusahaan
    ├── contexts/
    │   └── LanguageContext.jsx         # Context untuk pergantian bahasa (ID / EN)
    ├── pages/
    │   ├── Landing.jsx                 # Halaman utama (/)
    │   ├── Properties.jsx              # Halaman katalog semua properti (/properties)
    │   ├── PropertyDetail.jsx          # Halaman detail properti (/property/:id)
    │   └── Admin.jsx                   # Halaman panel kontrol admin (/admin)
    └── components/
        ├── theme.js                    # Konstanta class warna & tema UI
        ├── alert-dialog.jsx            # Komponen UI dialog konfirmasi
        ├── badge.jsx                   # Komponen UI badge/label
        ├── button.jsx                  # Komponen UI tombol
        ├── card.jsx                    # Komponen UI kartu
        ├── input.jsx                   # Komponen UI input teks
        ├── label.jsx                   # Komponen UI label form
        ├── sonner.jsx                  # Komponen wrapper toast notification (Sonner)
        ├── textarea.jsx                # Komponen UI textarea
        ├── images/                     # Aset gambar lokal (hero & logo)
        │   ├── hero1.jpeg
        │   ├── hero2.jpeg
        │   ├── hero3.jpeg
        │   ├── hero4.png
        │   └── map-logo.png
        └── ui/                         # Komponen UI spesifik per halaman/fitur
            ├── admin/
            │   ├── AdminHeader.jsx     # Header panel admin & tombol tambah properti
            │   ├── AdminTabs.jsx       # Navigasi tab pada halaman admin
            │   ├── ContactCard.jsx     # Kartu pesan/kontak masuk di admin
            │   ├── Dashboard.jsx       # Ringkasan statistik/dashboard admin
            │   ├── Property.jsx        # Daftar & pengelolaan properti di admin
            │   └── PropertyForm.jsx    # Modal/form tambah & edit properti
            ├── landing/
            │   ├── Navbar.jsx          # Navigasi atas (desktop & mobile) + tombol Admin
            │   ├── Hero.jsx            # Bagian hero carousel di halaman utama
            │   ├── About.jsx           # Bagian tentang perusahaan
            │   ├── PropertyPreview.jsx # Pratinjau properti (fallback ke mock.js jika backend mati)
            │   ├── Services.jsx        # Bagian layanan perusahaan
            │   ├── Location.jsx        # Bagian peta/lokasi perusahaan
            │   ├── Footer.jsx          # Bagian footer halaman utama
            │   ├── LoginModal.jsx      # Modal login admin dari navbar
            │   └── ContactModal.jsx    # Modal kontak (WhatsApp, Instagram, Facebook)
            ├── properties/
            │   ├── PropertyHeader.jsx  # Header halaman katalog properti
            │   ├── PropertyFilter.jsx  # Filter pencarian & kategori properti
            │   ├── PropertyGrid.jsx    # Grid daftar kartu properti
            │   └── KPRSimulator.jsx    # Komponen simulasi KPR
            └── propertydetail/
                ├── PropertyInfo.jsx    # Informasi detail & spesifikasi properti
                └── PropertySidebar.jsx # Sidebar aksi/kontak pada halaman detail properti
```

---

## Ringkasan Routing (`src/App.jsx`)
| Path | Halaman | Keterangan |
| :--- | :--- | :--- |
| `/` | `src/pages/Landing.jsx` | Halaman beranda utama |
| `/properties` | `src/pages/Properties.jsx` | Katalog daftar properti |
| `/property/:id` | `src/pages/PropertyDetail.jsx` | Detail informasi satu properti |
| `/admin` | `src/pages/Admin.jsx` | Panel manajemen properti admin |
