-- ==============================================================================
-- MIGRASI: Admin sejati + kunci storage
-- Jalankan di Supabase Dashboard -> SQL Editor
-- ==============================================================================
--
-- PENTING: jalankan langkah ini LEBIH DULU, sebelum policy di bawah diganti.
-- Kalau tidak, akun admin sekarang akan kehilangan akses dashboard.
--
--   UPDATE auth.users
--   SET raw_app_meta_data = raw_app_meta_data || '{"role":"admin"}'::jsonb
--   WHERE email = 'email-admin-anda';
--
-- app_metadata hanya bisa diubah lewat service role / SQL Editor, bukan oleh
-- user, jadi aman dipakai sebagai penanda admin. Jangan pakai user_metadata.
--
-- Setelah migrasi ini:
--   - Semua user login yang bukan admin tidak bisa lagi membaca/menulis konten.
--   - Hanya admin yang bisa upload/hapus file di bucket portfolio & certificates.
--   - contact_messages tidak lagi menerima insert dari anon key. Satu-satunya
--     jalur tulis adalah /api/contact memakai service role.
-- ==============================================================================

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.is_admin() FROM anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- Konten publik
DROP POLICY IF EXISTS "Admin Full Access Profile" ON public.profile;
CREATE POLICY "Admin Full Access Profile" ON public.profile
  FOR ALL TO authenticated
  USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin Full Access Education" ON public.education;
CREATE POLICY "Admin Full Access Education" ON public.education
  FOR ALL TO authenticated
  USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin Full Access Skills" ON public.skills;
CREATE POLICY "Admin Full Access Skills" ON public.skills
  FOR ALL TO authenticated
  USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin Full Access Projects" ON public.projects;
CREATE POLICY "Admin Full Access Projects" ON public.projects
  FOR ALL TO authenticated
  USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin Full Access Certificates" ON public.certificates;
CREATE POLICY "Admin Full Access Certificates" ON public.certificates
  FOR ALL TO authenticated
  USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Pesan kontak: hapus insert publik, batasi akses ke admin.
DROP POLICY IF EXISTS "Public Insert Messages" ON public.contact_messages;

DROP POLICY IF EXISTS "Admin Full Access Messages" ON public.contact_messages;
CREATE POLICY "Admin Full Access Messages" ON public.contact_messages
  FOR ALL TO authenticated
  USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Storage portfolio
DROP POLICY IF EXISTS "Authenticated Upload Portfolio Storage" ON storage.objects;
CREATE POLICY "Authenticated Upload Portfolio Storage" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'portfolio' AND public.is_admin());

DROP POLICY IF EXISTS "Authenticated Update Portfolio Storage" ON storage.objects;
CREATE POLICY "Authenticated Update Portfolio Storage" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'portfolio' AND public.is_admin())
  WITH CHECK (bucket_id = 'portfolio' AND public.is_admin());

DROP POLICY IF EXISTS "Authenticated Delete Portfolio Storage" ON storage.objects;
CREATE POLICY "Authenticated Delete Portfolio Storage" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'portfolio' AND public.is_admin());

-- Storage certificates
DROP POLICY IF EXISTS "Authenticated Upload Certificates Storage" ON storage.objects;
CREATE POLICY "Authenticated Upload Certificates Storage" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'certificates' AND public.is_admin());

DROP POLICY IF EXISTS "Authenticated Update Certificates Storage" ON storage.objects;
CREATE POLICY "Authenticated Update Certificates Storage" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'certificates' AND public.is_admin())
  WITH CHECK (bucket_id = 'certificates' AND public.is_admin());

DROP POLICY IF EXISTS "Authenticated Delete Certificates Storage" ON storage.objects;
CREATE POLICY "Authenticated Delete Certificates Storage" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'certificates' AND public.is_admin());

-- Batasi tipe file dan ukuran di level bucket. SVG sengaja ditolak agar bucket
-- publik tidak bisa dipakai menyajikan dokumen aktif.
UPDATE storage.buckets
SET file_size_limit = 10 * 1024 * 1024,
    allowed_mime_types = ARRAY[
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
      'application/pdf'
    ]
WHERE id IN ('portfolio', 'certificates');
