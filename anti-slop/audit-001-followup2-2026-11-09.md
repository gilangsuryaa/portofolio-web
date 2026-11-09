# Audit 001 — Follow-up 2 (MEDIUM 7-18) — 2026-11-09

Perbaikan temuan MEDIUM 7-18 yang disetujui. Mengikuti `DESIGN.md` (ENERGY 2 / RHYTHM 2 /
MOTION 1). Yang tidak disebut tidak disentuh.

## 7. R-05 — bento grid
- `components/Projects.tsx`: mosaic asimetris (7/5, 6/6) diganti grid 2 kolom; proyek pertama
  jadi sorotan 2 kolom (hierarki, alas an tertulis di komentar).
- Split Hero/About 8/4 dipertahankan sebagai komposisi 2 elemen (bukan mosaic).

## 8. R-05 — uniform section rhythm
Header section divariasikan: Education kini timeline vertikal, Skills header polos tanpa
kartu-ikon, Projects/Certificates header judul + deskripsi (tanpa pill), About tetap 8/4.

## 9. R-06 — eyebrow uppercase wide-tracking
Semua `uppercase tracking-wider` di section publik dihapus; label jadi normal case.
Sisa `uppercase tracking` hanya di `components/ImageUploadInput.tsx` (label form admin).

## 10. R-04 — ikon Lucide dekoratif
Ikon eyebrow dilepas (About `User`/`Compass`, Education `GraduationCap`, Skills `Code2`,
Projects `Briefcase`, Certificates `Award`, Contact `MessageSquare`, project `UserCheck`/
`Wrench`/`Clock`). Ikon fungsional dipertahankan (kalender, sosial, chevron, loader, X).

## 11. R-08 — arrow di tombol
Dilepas dari Navbar CTA, Hero "View Projects", link statistik admin, submit login.
Dipertahankan di tautan "Case Study" (isyarat arah navigasi) dan kartu aksi admin.

## 12. R-09 — pill eyebrow
Pill eyebrow di atas headline Projects/Certificates/Contact dihapus. Badge status Hero jadi
teks polos dengan satu dot statis. Label kategori project jadi teks biasa.

## 13. R-13 — glow
Semua `<div className="bento-glow" />` dihapus dan kelas `.bento-glow` dibuang dari
`globals.css`. Shadow glow berwarna (`shadow-*-500/20`, `/25`) diganti `shadow-sm` di
seluruh app + admin.

## 14. R-10 — glassmorphism
Blur dihapus dari overlay drawer mobile, pill lokasi Hero, badge kategori, header admin,
tombol tutup modal. Glass tersisa: navbar (2 halaman, satu pola) + overlay modal sertifikat.

## 15. R-01 — gradient + aksen
Gradient kartu Hero dan kartu philosophy jadi warna solid. Gradient sisa hanya overlay
legibilitas teks (avatar Hero, hover cover sertifikat). Pill berwarna lintas-section hilang
seiring temuan 9/12, menyisakan satu aksen biru + status.

## 16. R-19 — pulse loop
`animate-pulse` di dot status Hero dihapus; dot statis.

## 17. R-14 — kartu identik
Education: 3 kartu identik diganti timeline vertikal, penanda status (Aktif) memakai warna
aksen hanya pada entri aktif. Projects: kartu pertama diangkat jadi sorotan.

## 18. R-26 — dot carousel non-fungsional
Deretan `<div>` dot di `components/Certificates.tsx` dihapus.

## Bukti
- `npx tsc --noEmit`: bersih.
- `npm run build`: `EXIT=0`, `.next/BUILD_ID` diperbarui (2026-11-09 13:57).
- Grep pasca-perbaikan: `bento-glow` 0; `animate-pulse` publik 0; `ArrowUpRight` tersisa 1
  (case study); colored shadow 0; `uppercase tracking` publik 0 (kecuali ImageUploadInput).

## Sisa / catatan
- Kelas `.bento-card` dan token `bento` di `tailwind.config.ts` masih ada; ini penamaan
  internal, bukan elemen yang dilihat pengguna. Bisa diganti menyeluruh terpisah.
- Panel admin masih pakai banyak `text-gray-400` di latar terang (kontras). Kandidat temuan
  baru R-25.
- Verifikasi runtime dari browser (klik nyata) belum dilakukan di lingkungan ini; bukti di
  atas dari build + inspeksi kode.
