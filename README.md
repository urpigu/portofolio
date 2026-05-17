# ⚡ Portfolio — Anak Agung Ngurah Sadhu Gunawan

Website portofolio pribadi yang dibangun dengan estetika **ultra-minimalis** bertema gelap. Fokus pada tipografi, ruang kosong, dan interaksi mikro yang halus.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?logo=greensock&logoColor=white)
![Lenis](https://img.shields.io/badge/Lenis-Smooth_Scroll-000?logoColor=white)

## ✨ Fitur

- 🎨 **Desain Ultra-Minimalis** — Latar belakang hitam pekat `#080808`, tipografi PP Neue Montreal, tanpa elemen dekoratif berlebihan.
- 🖱️ **Smooth Scrolling** — Menggunakan [Lenis](https://lenis.darkroom.engineering/) untuk pengalaman scroll yang halus dan natural.
- 🎬 **Animasi GSAP** — Scroll-triggered reveals, staggered entrance, dan micro-interactions pada hover.
- 🎵 **Music Player** — Pemutar musik minimalis dengan kartu bertumpuk (_stacked cards_), progress bar, dan kontrol navigasi.
- 📱 **Responsif** — Tata letak yang adaptif untuk desktop dan mobile.
- 🔄 **Marquee Proyek** — Kartu proyek bergulir horizontal secara otomatis dan berhenti saat hover.

## 🛠️ Tech Stack

| Teknologi           | Kegunaan                    |
| ------------------- | --------------------------- |
| **React 19**        | Library UI                  |
| **Vite 8**          | Build tool & dev server     |
| **Tailwind CSS v4** | Utility-first CSS framework |
| **GSAP 3**          | Animasi & ScrollTrigger     |
| **Lenis**           | Smooth scroll               |

## 📁 Struktur Proyek

```
src/
├── assets/           # Font, gambar, dan file audio
│   ├── fonts/        # PP Neue Montreal
│   ├── images/       # Logo & thumbnail
│   └── music/        # File MP3
├── components/       # Komponen React
│   ├── Navbar.jsx
│   ├── HeroSection.jsx
│   ├── AboutSection.jsx
│   ├── ToolsSection.jsx
│   ├── ProjectsSection.jsx
│   ├── PlaygroundSection.jsx
│   └── Footer.jsx
├── data/             # Data statis
│   ├── projects.js
│   ├── playlist.js
│   └── tools.js
├── App.jsx           # Root component + Lenis + GSAP
├── main.jsx          # Entry point
└── index.css         # Global styles + Tailwind
```

## 🚀 Menjalankan Secara Lokal

```bash
# Clone repository
git clone https://github.com/urpigu/portofolio.git
cd portofolio

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

## 📦 Build untuk Produksi

```bash
npm run build
npm run preview
```

## 🌐 Deployment

Proyek ini di-deploy menggunakan [Vercel](https://vercel.com). Cukup hubungkan repository GitHub, dan Vercel akan mendeteksi konfigurasi Vite secara otomatis.

## 📄 Lisensi

Proyek ini dibuat untuk keperluan portofolio pribadi.

---

Dibuat dengan ☕ oleh **Anak Agung Ngurah Sadhu Gunawan**
