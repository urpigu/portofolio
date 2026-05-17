# Portfolio — Style Reference & PRD (Ultra Minimalist)

> Typography-driven, highly focused, and strictly minimalist.

**Theme:** dark

Portofolio ini beroperasi dengan estetika _dark mode_ yang sangat minimalis, menggunakan latar belakang hitam pekat murni (`#080808`) tanpa adanya elemen dekoratif yang mengganggu (seperti gradien jaring/_mesh gradient_ atau bayangan kompleks). Fokus utama desain adalah pada tata letak, tipografi, dan ruang kosong (_white space_). Elemen UI dirancang sangat datar (_flat_) dengan sedikit sentuhan efek kaca (_glassmorphism_) hanya pada komponen fungsional seperti navigasi atau garis tepi kartu. Kesan keseluruhannya adalah kehadiran digital yang "100x Bagus", sangat tenang, profesional, dan mudah dinavigasi.

## Tokens — Colors

| Name              | Value                       | Token                   | Role                                                                                                                                          |
| ----------------- | --------------------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Pure Black        | `#080808`                   | `--color-pure-black`    | Latar belakang utama (100%). Menghapus semua gradien untuk kesan super bersih.                                                                |
| Pure White        | `#ffffff`                   | `--color-pure-white`    | Teks utama, elemen antarmuka, dan tindakan primer.                                                                                            |
| Glass Surface     | `rgba(18, 18, 18, 0.85)`    | `--color-glass-surface` | Latar belakang solid semi-transparan untuk _navbar_ dan _glass cards_. **Tanpa `backdrop-filter: blur()`** demi performa scroll yang optimal. |
| Dark Glass Border | `rgba(255, 255, 255, 0.08)` | `--color-glass-border`  | Batas pinggir (_border_) tipis 1px.                                                                                                           |

## Tokens — Typography

### PP Neue Montreal — The Only Typeface. · `--font-neue-montreal`

- **Substitute:** system-ui, sans-serif
- **Line height:** 1.8 (Sangat lapang)
- **Tracking (Letter Spacing):** `tracking-wide` (0.025em) atau `tracking-wider` (0.05em) mutlak diperlukan untuk paragraf deskripsi agar teks tidak terasa berdempetan dan mudah dibaca. Jangan menggunakan nilai negatif pada teks kecil.
- **Bahasa Indonesia:** Semua elemen antarmuka, dari navigasi, label, tombol, hingga paragraf, **wajib** menggunakan Bahasa Indonesia yang profesional dan baku. Dilarang menggunakan Bahasa Inggris kecuali untuk nama paten teknologi (misal: React, Node.js).
- **Anti-Singkatan:** Jangan pernah menggunakan singkatan dalam antarmuka profesional (contoh: "Mgmt" harus ditulis penuh "Management").

## Layout & Architecture: "1 Menu = 1 Layar"

- **Konsep:** Setiap seksi utama (_Hero, About, Tools, Projects, Music_) menempati ruang vertikal minimum 100vh (`min-h-screen`) dan konten di dalamnya diposisikan tepat di tengah secara vertikal (`flex-col justify-center`).
- **Isolasi Konten:** Pendekatan ini mencegah pengguna melihat "potongan" dari seksi lain sebelum mereka berniat men-scroll, menciptakan kesan yang sangat fokus dan eksklusif.
- **Marquee Proyek:** Pada seksi Proyek, kartu bergulir horizontal secara otomatis menggunakan CSS `@keyframes` (kelas `.marquee-track`). Kartu dibungkus dalam **dua grup identik** agar translasi `-50%` menghasilkan loop yang mulus tanpa glitch. Marquee berhenti saat hover. Setiap kartu memiliki tombol **Github** di kanan bawah yang mengarahkan langsung ke repositori.
- **Hidden Scrollbar:** Scrollbar peramban disembunyikan sepenuhnya untuk kesan seakan-akan antarmuka adalah kanvas murni.
- **Navbar:** Navigasi atas mengambang berbentuk pil di tengah atas layar dengan latar belakang solid semi-transparan. **Tidak menggunakan `backdrop-filter`** untuk menjaga performa scroll tetap mulus.
- **Footer:** Area paling bawah murni bersih, difokuskan pada tiga tombol tautan bundar berupa ikon (Github, LinkedIn, WhatsApp) yang dilengkapi efek _hover_ interaktif.
- **Font Sizes:** Diperbesar secara proporsional dengan jarak antar baris normal-padat (`leading-relaxed`) agar nyaman dibaca dan tetap rapi dalam satu layar (compact).
- **Font Weights:**
  - **Judul/Highlight utama:** Menengah (`font-medium`).
  - **Kata penting/penekanan dalam judul:** Semi-tebal dan Miring (`font-semibold italic`).
  - **Deskripsi:** Buku/Normal (`font-normal` / Book).
  - **Tag/Kategori:** Tipis (`font-thin` / Thin).

## Arsitektur File

- **Data terpisah dari komponen:** Data statis seperti daftar proyek (`src/data/projects.js`), daftar putar musik (`src/data/playlist.js`), dan kategori alat (`src/data/tools.js`) diekstrak ke folder `src/data/` agar komponen tetap bersih dan fokus pada tampilan.
- **GSAP Plugin Registration:** `gsap.registerPlugin(ScrollTrigger)` hanya dipanggil **sekali** di `App.jsx`. Komponen anak tidak perlu mendaftarkan ulang plugin.
- **Tidak ada file yang tidak digunakan:** File sisa template (_react.svg, vite.svg, App.css_) dan komponen yang tidak diimpor (_button.jsx, utils.js_) telah dihapus.

## Animasi, Interaksi & Fitur (GSAP + Musik)

Portofolio ini mengombinasikan **GSAP** untuk animasi elegan dan komponen fungsional interaktif.

### 1. Music Playground

- Pemutar musik (_Music Player_) yang sangat fokus (tanpa teks dekoratif tambahan) menyertakan:
  - **Kartu bertumpuk (_Stacked Cards_):** Semua kartu lagu ditampilkan secara bersamaan. Kartu aktif berada di depan (skala penuh, tanpa blur), sementara kartu lainnya berada di belakang dengan efek _blur_ dan skala lebih kecil. Saat pengguna menekan tombol _next/prev_, posisi kartu bergeser (_swipe_) dengan transisi CSS `cubic-bezier` yang halus.
  - **Desain terbuka (tanpa kotak):** Pemutar tidak dibungkus dalam _glass card_. Sampul album, info lagu, progress bar, dan kontrol ditampilkan langsung di atas latar belakang hitam untuk kesan ultra-minimalis.
  - **Tanpa header seksi:** Tidak ada label nomor atau judul seksi. Pemutar tampil langsung tanpa pengantar teks, memperkuat kesan imersif dan fokus.
  - **Ukuran kompak:** Sampul album menggunakan rasio `1:1` dengan `maxWidth: 320px`.
  - **Tombol putar _outlined_:** Tombol putar menggunakan gaya _border_ (bukan solid putih) untuk konsistensi minimalis.
  - **Tanpa _autoplay_:** Musik tidak diputar secara otomatis saat halaman dimuat.
  - Pengatur waktu (_Scrubber_) minimalis tipis (`h-1`) dengan bilah kemajuan presisi.
  - Indikator titik (_dot indicator_) di bawah kontrol.
  - Kontrol navigasi yang disederhanakan.

### 2. Smooth Scroll (Lenis)

- Menggunakan **Lenis (ReactLenis)** dengan konfigurasi yang telah dioptimalkan:
  - `lerp: 0.12` — Nilai lebih tinggi dari default agar scroll berhenti lebih cepat dan tidak terasa "melayang" setelah jari dilepas.
  - `duration: 1.0` — Memberikan deselerasi yang terprediksi dan konsisten.
  - `wheelMultiplier: 0.8` — Mengurangi sensitivitas roda mouse agar tidak terlalu cepat.
  - `smoothWheel: true` — Menghaluskan input roda mouse.
- Navigasi tautan jangkar (_anchor link_) diatur secara spesifik menggunakan `lenis.scrollTo()` demi mencegah konflik _"patah-patah"_ yang sering terjadi akibat bentrokan antara Lenis dan fungsi bawaan `scroll-behavior: smooth` pada peramban. Scrollbar tetap disembunyikan seluruhnya.

### Core Animations (GSAP)

- **No Heavy GSAP Transforms:** Animasi GSAP disederhanakan. Jarak translasi Y diperpendek (maksimal `20px` atau murni `opacity`) agar tidak memaksa _browser_ menghitung ulang _layout_ secara berat saat di-scroll.
- **No Background Animations:** Semua animasi gradien dihilangkan. Latar belakang statis murni hitam.
- **No Heavy Filters:** Dilarang menggunakan `backdrop-filter: blur()` pada elemen _fixed_ (seperti Navbar) karena menyebabkan _stuttering_ saat scroll. Efek `filter: blur()` hanya diperbolehkan pada elemen statis yang tidak bergerak saat scroll (seperti kartu bertumpuk di Playground).
- **Scroll-Triggered Reveals:** Komponen muncul perlahan dari bawah dengan translasi Y dan durasi `0.8s` dengan _easing_ `power3.out`.
- **Staggered Animations:** Kartu proyek dan lencana _Tools_ dimunculkan bertahap (_stagger_), memberikan sensasi masuk yang elegan tanpa terasa berisik.
- **Hover Micro-Interactions:** Setiap elemen yang dapat berinteraksi (tautan navigasi kontak, kartu _tools_, ikon _footer_) dilengkapi dengan animasi _hover_ GSAP (seperti sedikit terangkat/_scale_ atau rotasi kecil) untuk memberikan umpan balik visual instan.

## Pedoman Performa

> **Aturan Utama:** Jangan gunakan properti CSS yang memicu _compositing_ berat pada elemen yang bergerak saat scroll.

- `backdrop-filter` → **Dilarang** pada elemen `position: fixed` atau yang bergerak saat scroll.
- `will-change` → Hanya digunakan jika terbukti membantu, jangan diterapkan secara spekulatif.
- `transform: translateZ(0)` → **Dilarang** pada `html` atau `body` karena menghancurkan `position: fixed`.
- `gsap.registerPlugin()` → Hanya dipanggil **sekali** di `App.jsx`.
- `feTurbulence` (SVG Noise) → **Dilarang** karena membebani CPU secara signifikan saat scroll.
- **GSAP Imports:** **Jangan** import `ScrollTrigger` di komponen anak. Plugin sudah diregistrasi global di `App.jsx` — import ulang di komponen akan memicu error ESLint `no-unused-vars`.

## Aksesibilitas

- **`prefers-reduced-motion`:** Menghormati preferensi pengguna yang mengaktifkan pengurangan gerakan. Semua animasi dan transisi dinonaktifkan secara otomatis melalui media query `@media (prefers-reduced-motion: reduce)`.
- **`lang="id"`** pada `<html>` untuk pembaca layar.
- **`aria-label`** pada tombol interaktif (hamburger menu, kontrol musik).
- **Open Graph meta tags** untuk pratinjau tautan di media sosial.
- **`theme-color`** disetel ke `#080808` agar sesuai dengan latar belakang gelap di peramban mobile.

## Quick Start (Tailwind v4)

```css
@theme {
  /* Colors */
  --color-pure-black: #080808;
  --color-pure-white: #ffffff;
  --color-glass-surface: rgba(18, 18, 18, 0.85);
  --color-glass-border: rgba(255, 255, 255, 0.08);

  /* Typography */
  --font-neue-montreal:
    "PP Neue Montreal", ui-sans-serif, system-ui, sans-serif;

  /* Line Height overrides */
  --leading-body: 1.8;
  --leading-relaxed: 2;

  /* Border Radius */
  --radius-bento: 24px;
  --radius-pill: 9999px;
}
```
