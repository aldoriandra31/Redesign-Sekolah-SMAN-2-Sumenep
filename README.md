# Redesign Website SMAN 2 Sumenep

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

Prototipe redesign website **SMAN 2 Sumenep** untuk keperluan penelitian skripsi. Dibangun dengan HTML, CSS, dan JavaScript vanilla — tanpa framework, tanpa build step, langsung jalan di browser.

---

## Preview

| Beranda | Berita | Galeri |
|---|---|---|
| ![Beranda](./captures/Beranda1.webp) | ![Berita](./captures/Berita1.webp) | ![Galeri](./captures/Galeri1.webp) |

| Profil | Kontak |
|---|---|
| ![Profil](./captures/Profil1.webp) | ![Kontak](./captures/Kontak1.webp) |

---

## Fitur

- **Responsif** — Optimal di mobile, tablet, dan desktop
- **Identitas Visual Resmi** — Skema warna charcoal & gold, kontras WCAG AA
- **Halaman Lengkap**:
  - Beranda ([index.html](./index.html))
  - Profil Sekolah dengan anchor scroll ([profil.html](./profil.html))
  - Portal Berita dengan filter kategori ([berita.html](./berita.html))
  - Detail Berita ([berita-detail.html](./berita-detail.html))
  - Galeri Foto dengan lightbox ([galeri.html](./galeri.html))
  - Kontak & Peta Lokasi ([kontak.html](./kontak.html))
- **Aksesibilitas** — Navigasi keyboard, HTML semantik, waktu muat cepat

---

## Struktur Proyek

```
sman2-redesign/
├── index.html              # Beranda
├── profil.html             # Profil sekolah
├── berita.html             # Daftar berita & pengumuman
├── berita-detail.html      # Detail artikel berita
├── galeri.html             # Galeri foto
├── kontak.html             # Kontak & peta
├── css/
│   └── style.css           # Seluruh styling & design tokens
├── js/
│   ├── nav.js              # Logika navigasi & mobile menu
│   ├── berita.js           # Render & filter berita
│   └── galeri.js           # Lightbox galeri
├── data/
│   ├── berita.js           # Data artikel berita (array objek)
│   └── galeri.js           # Data foto galeri (array objek)
├── assets/                 # Logo, gambar, ikon
└── captures/               # Screenshot tampilan halaman
```

---

## Menjalankan Secara Lokal

Tidak memerlukan instalasi atau build. Dua cara:

**1. Buka langsung di browser**
```
Buka file index.html di browser
```

**2. Pakai local server** *(disarankan, untuk menghindari isu CORS)*
```bash
# Jika ada Python
python -m http.server 8000

# Jika pakai VS Code, gunakan ekstensi Live Server
```

---

## Pemeliharaan Konten

Semua konten bersifat data-driven — edit file data, tampilan otomatis terupdate.

| Konten | File | Cara Edit |
|---|---|---|
| **Berita & Pengumuman** | [`data/berita.js`](./data/berita.js) | Tambah/edit objek dalam array |
| **Galeri Foto** | [`data/galeri.js`](./data/galeri.js) | Tambah/edit objek dalam array |
| **Teks Profil** | [`profil.html`](./profil.html) | Edit langsung di HTML |
| **Info Kontak** | [`kontak.html`](./kontak.html) | Edit langsung di HTML |

---

## Deployment

File statis — tidak perlu proses build. Upload dan langsung jalan.

| Platform | Cara |
|---|---|
| **Cloudflare Pages** | Connect repo, framework preset: **None** |
| **Vercel / Netlify** | Connect repo, framework preset: **Other** |
| **cPanel / Shared Hosting** | Upload seluruh isi repositori ke `public_html/` |
| **GitHub Pages** | Enable di Settings → Pages → branch `main` |

---

## Disclaimer

> Repositori ini merupakan **prototipe redesign** untuk keperluan penelitian akademik (skripsi). Bukan website resmi SMAN 2 Sumenep dan tidak berafiliasi secara resmi dengan institusi tersebut.


