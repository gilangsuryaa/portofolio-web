# Audit 001 — Follow-up 3 (LOW 19-24) — 2026-11-09

Perbaikan temuan LOW 19-24 yang disetujui.

## 19. R-11 — radius pill berlebihan
Skala radius diberlakukan (didokumentasikan di `DESIGN.md`):
- Kartu `1.75rem`; kontainer navbar `rounded-2xl`; tombol aksi `rounded-lg`;
  tag/toggle kecil `rounded-md`; tombol ikon bulat tetap `rounded-full`.
- Diubah: kontainer navbar (Navbar + project), CTA Navbar, CTA drawer mobile, toggle bahasa,
  tag kategori Projects, pill lokasi Hero, tombol back-to-home + aksi project, tombol
  "Send Another Message" ContactForm.

## 20. R-12 — shadow default + hover-lift
- `.bento-card:hover` kini hanya `border-color`; `translateY(-2px)` dan box-shadow hover
  dihapus (termasuk varian `.dark`).
- Hover-lift dilepas dari CTA Navbar dan tombol Hero.

## 21. R-29 — palet aksen
- Hover ikon sosial (Mail, Instagram) diseragamkan ke aksen biru (sebelumnya merah + pink).
- `MapPin` hero dari `text-red-400` → `text-neutral-300`.
- Palet publik aktif = netral + satu aksen biru; emerald/red/amber hanya untuk status nyata
  (tersedia, sukses, error, ikon matahari). Dicatat di `DESIGN.md`.

## 22. R-15/R-16 — CTA & copy generik
- Navbar CTA "Hubungi / Get in Touch" → "Ajak Kerja Sama / Work With Me".
- CTA drawer mobile sama + glyph "↵" dihapus.
- Hero "Lihat Proyek / View Projects" → "Lihat Studi Kasus / See Case Studies".
- ContactForm headline "Mari Memulai Sesuatu yang Hebat Bersama" →
  "Punya proyek atau pertanyaan? / Have a project or a question?".

## 23. R-20 — identitas
- Font heading kini benar-benar dipakai: aturan base `h1..h4 { font-family: var(--font-heading) }`
  memakai Plus Jakarta Sans; body tetap Inter. Sebelumnya variabel heading terdefinisi tapi
  tidak terpakai.
- Diperkuat oleh skala radius, palet satu aksen, dan copy spesifik di atas.

## 24. R-31 — alasan keputusan
- `DESIGN.md` diberi bagian Skala radius, Shadow, Warna, Copy, dan pemakaian font heading.

## Bukti
- `npx tsc --noEmit`: `TSC=0`.
- `npm run build`: `EXIT=0`.
- Runtime `next start` (port 3111, lalu dihentikan):
  - `/` → 200.
  - Copy baru render (id): "Ajak Kerja Sama", "Lihat Studi Kasus", "Punya proyek atau
    pertanyaan". Copy lama ("Get in Touch", "View Projects", "Mari Memulai Sesuatu") = 0.
  - `rounded-2xl` + `rounded-lg` diterapkan pada navbar/tombol.
  - Hover sosial: hanya `hover:text-blue-600` (27), tanpa pink/red.
  - CSS terkompilasi berisi `h1,h2,h3,h4{font-family:var(--font-heading)...}` dan
    `.bento-card:hover{border-color:...}` (tanpa shadow/lift).

## Sisa (di luar 19-24)
- Nama kelas `.bento-card` + token `bento` di `tailwind.config.ts` (internal).
- Admin `text-gray-400` di latar terang (kontras) — kandidat temuan baru.
- Verifikasi klik nyata di browser belum dilakukan; bukti dari build + runtime HTTP +
  inspeksi kode/CSS.
