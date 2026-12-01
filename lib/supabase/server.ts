import { createClient, SupabaseClient } from '@supabase/supabase-js';

/**
 * KHUSUS SERVER — JANGAN PERNAH diimpor dari komponen client.
 *
 * Berkas ini memakai SUPABASE_SERVICE_ROLE_KEY, yang sengaja TIDAK berawalan
 * NEXT_PUBLIC_ agar tidak ikut dibundel ke browser. Kunci itu melewati seluruh
 * aturan RLS, jadi kalau sampai bocor ke sisi klien, siapa pun bisa membaca dan
 * mengubah seluruh isi database.
 *
 * Satu-satunya pemakainya saat ini adalah app/api/contact/route.ts.
 */

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export function getSupabaseServerClient(): SupabaseClient | null {
  if (!url || !serviceRoleKey) return null;

  // Tanpa service role, tulis pesan kontak tidak boleh jatuh ke anon key:
  // setelah policy insert publik dihapus, anon key hanya akan gagal dan
  // menyamarkan salah konfigurasi sebagai galat database.
  return createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
