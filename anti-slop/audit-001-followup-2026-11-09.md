# Audit 001 — Follow-up (HIGH 1-6) — 2026-11-09

Perbaikan untuk temuan HIGH nomor 1-6 yang disetujui. Yang tidak disebut tidak disentuh.

## Yang diubah

1. **R-02 — em dash.** `app/layout.tsx:23` title → `Gilang Surya Ramadhan - Portfolio`.
   `components/Hero.tsx:17-18` default title → pakai `-`. Tidak ada lagi `—` di teks UI
   (sisa hanya di regex pembersih dan komentar kode).

2. **R-25 — kontras.** Label `text-neutral-400` yang tampil di latar terang dinaikkan ke
   `text-neutral-500 dark:text-neutral-400` (≈4.6:1 terang, tetap terang di gelap):
   `components/About.tsx` (eyebrow + 3 label spesifikasi), `components/Skills.tsx:59`
   (kategori), `components/ContactForm.tsx:89,183`, `app/project/[slug]/page.tsx`
   (3 label metadata, Previous/Next, footer). `text-neutral-400` yang tersisa hanya di
   dalam kartu gelap (About) dan pada ikon, bukan teks.

3. **R-39 — cursor.** `app/globals.css` dapat `@layer base` dengan aturan `:where()`:
   `a[href]`, `button:not(:disabled)`, `[role=button|tab|switch]`, `summary`, `select`,
   `label[for]`, checkbox/radio → `cursor: pointer`; `[disabled]`/`[aria-disabled]` →
   `not-allowed`. Specificity 0, tidak menimpa utility Tailwind.

4. **R-37 — arah desain.** Dibuat `DESIGN.md`: identitas, dials `ENERGY 2 / RHYTHM 2 /
   MOTION 1`, palet, tipografi, prinsip komponen. Alasan keputusan kini tertulis (R-31).

5. **R-23/R-38 — placeholder form.** `components/ContactForm.tsx:141` `"John Doe"` →
   `t('Nama lengkap kamu', 'Your full name')`. `name@example.com` dipertahankan (placeholder
   jujur per aturan).

6. **R-35 — verifikasi.** Build dijalankan (lihat bukti di bawah).

## Bukti R-35

- `npm run build` → `EXIT=0`, `.next/BUILD_ID` dihasilkan, TypeScript selesai tanpa error.
- Click-through **inspeksi kode** (deliverable tidak dibuka di browser di lingkungan ini;
  tidak diklaim sebagai klik nyata):
  - Navbar: logo → `/`; link → `/` + `#about`, `#work`, `#certificates`, `#skills`,
    `#education`, `#contact`; semua `id` section ada.
  - Toggle tema (`toggleTheme`) dan bahasa (`toggleLang`) mengubah state; `aria-label` ada.
  - Menu mobile: tombol toggle + `aria-expanded`; drawer `aria-hidden` saat tertutup;
    tutup via backdrop.
  - Hero: Download CV (`<a download>`), Lihat Proyek → `#work`.
  - Projects: Case Study → `/project/[slug]` (halaman ada); GitHub eksternal.
  - Certificates: panah carousel scroll; kartu → modal, tutup via backdrop/X/Escape.
  - ContactForm: submit → `submitContactMessage`, state idle/loading/success/error.
  - Footer: LinkedIn/mailto/GitHub/Instagram eksternal nyata; back-to-top berfungsi.
  - Project page: back → `/`, prev/next → halaman proyek lain, source/live eksternal.
  - Admin: login form → `signIn`; nav sidebar; logout.

## Catatan / belum dikerjakan (di luar scope 1-6)

- Temuan MEDIUM/LOW 7-24 belum disentuh.
- Kontras di panel admin: masih ada `text-gray-400` di latar terang (61 pemakaian,
  sebagian berpasangan `dark:`). Belum masuk temuan 2 tertulis; jadi kandidat temuan baru.
- `#certificates` bisa jadi link mati bila daftar sertifikat kosong (section `return null`).
- Menu mobile belum punya handler Escape (modal sertifikat sudah punya).
