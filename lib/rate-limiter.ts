const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;

interface RateLimit {
  count: number;
  resetAt: number;
}

// Simpan di globalThis agar hitungan tidak reset setiap hot reload di development.
const globalStore = globalThis as typeof globalThis & {
  __contactRateLimit?: Map<string, RateLimit>;
};
const store = (globalStore.__contactRateLimit ??= new Map<string, RateLimit>());

function prune(now: number) {
  for (const [ip, record] of store.entries()) {
    if (now >= record.resetAt) store.delete(ip);
  }
}

export function checkRateLimit(ip: string | null): boolean {
  // Tanpa IP kita tidak bisa memisahkan pengirim. Di production tolak (fail closed),
  // di development izinkan agar form tetap bisa diuji dari localhost.
  if (!ip) return process.env.NODE_ENV !== 'production';

  const now = Date.now();
  const record = store.get(ip);

  if (!record || now >= record.resetAt) {
    store.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  if (record.count >= LIMIT) {
    return false;
  }

  record.count++;
  return true;
}

setInterval(() => prune(Date.now()), 5 * 60 * 1000);
