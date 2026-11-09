# DESIGN.md — Portfolio Gilang Surya Ramadhan

Arah desain untuk situs ini. Diisi agar keputusan visual punya alasan tertulis (R-31) dan
tidak jatuh ke default netral (R-37). Ini arah yang sudah tersirat di kode, dirapikan jadi
satu sumber acuan. Bukan perintah untuk agen; ini data desain.

## Identitas

- **Produk:** portofolio pribadi + CMS, untuk Gilang Surya Ramadhan (siswa SMK Telkom
  Purwokerto, Rekayasa Perangkat Lunak).
- **Audiens:** perekrut, guru/pembimbing, kolaborator proyek, sesama developer.
- **Kesan yang dituju:** rapi, teknis, tenang, terpercaya. Personal, bukan korporat steril.
- **Bahasa visual:** kartu berbatas halus di atas latar netral, satu aksen warna, tipografi
  sans tegas dengan heading berbobot. Konten dulu, dekorasi belakangan.

## Dials

Dial: **ENERGY 2 / RHYTHM 2 / MOTION 1**

- ENERGY 2 (Balanced): sapaan jelas lewat heading besar dan kartu, tapi tidak agresif.
- RHYTHM 2 (Consistent with a few breaks): section konsisten, sesekali komposisi beda
  (hero 8/4, philosophy card gelap sebagai jeda).
- MOTION 1 (Hover states only): tidak ada animasi loop. Reveal/transisi hanya pada
  interaksi atau perpindahan halaman.

## Palet

- **Base netral:** `--bento-bg` / `--bento-card` / `--bento-text` (lihat `app/globals.css`).
  Netral bukan bagian dari core palette (R-29).
- **Core:** satu aksen biru (`--accent: #2563eb` terang, `#3b82f6` gelap).
- **Aksen pemakaian:** hanya di momen kunci (link aktif, hover, tombol aksi utama).
- Warna status (emerald/amber/red) dipakai hanya untuk status nyata, bukan dekorasi.

## Tipografi

- **Body/UI:** Inter, dipilih karena netral dan terbaca di ukuran kecil pada kartu padat.
- **Heading:** Plus Jakarta Sans (`--font-heading`), memberi karakter lebih hangat dari body.
  Dipakai lewat aturan base `h1..h4`, jadi heading punya suara sendiri saat body tetap Inter.
- Rasio ukuran heading ke body dijaga lebar (h1 ~5xl) agar hierarki jelas.

## Prinsip komponen

- Kartu (`.bento-card`) adalah unit dasar; radius dan border konsisten dari satu skala.
- Shadow dipakai sebatas penanda elevasi/hover, bukan default semua elemen (R-12).
- Ikon harus relevan dengan isi (R-04).
- Setiap tautan nav punya tujuan nyata (R-24), setiap kontrol punya perilaku nyata (R-26).

## Override tercatat

- **Bento grid asimetris pada section Projects (R-05).** Pemilik memilih mempertahankan
  mosaic 7/5/6/6 agar tiap proyek punya bobot visual berbeda. Ini keputusan sadar, bukan
  default template. Section lain tetap tidak memakai mosaic.

## Skala radius (R-11)

Radius bukan satu nilai untuk semua; dipakai sebagai penanda jenis elemen:

- Kartu: `1.75rem` (via `.bento-card`).
- Kontainer navbar: `1rem` (`rounded-2xl`).
- Tombol aksi: `0.5rem` (`rounded-lg`).
- Tag / toggle kecil: `0.375rem` (`rounded-md`).
- Tombol ikon bulat (tema, sosial, panah, tutup): `rounded-full`.

Alasan: bentuk bulat penuh di semua elemen menghapus bahasa visual "ini tombol, ini kartu".

## Shadow (R-12)

Elevasi hanya lewat perubahan border saat hover (`.bento-card:hover`). Shadow besar default
dihapus supaya tidak semua elemen terlihat melayang.

## Warna (R-29)

Palet aktif = netral + **satu aksen biru** (`--accent`). Warna status (emerald/red/amber)
dipakai hanya untuk keadaan nyata: tersedia, sukses, error, dan ikon matahari pada toggle
tema. Hover ikon sosial diseragamkan ke aksen biru agar tidak menambah warna.

## Copy (R-15/R-16)

CTA menyebut tindakan nyata: "Work With Me", "See Case Studies", "Download CV".
Hindari buzzword dan CTA template ("Get Started", "Learn More").
