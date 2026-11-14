import type { MetadataRoute } from 'next';
import { getProjects } from '@/lib/data-service';

// Domain kanonik. Diambil dari env bila tersedia agar preview deployment tidak
// mendaftarkan URL preview ke mesin pencari.
const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://gilangsuryaramadhan.my.id';

// Sitemap dibuat per-request: daftar studi kasus berasal dari database, jadi
// proyek baru harus langsung ikut terdaftar tanpa menunggu deploy ulang.
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects().catch(() => []);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects
    .filter((project) => Boolean(project.slug))
    .map((project) => ({
      url: `${baseUrl}/project/${project.slug}`,
      lastModified: project.created_at ? new Date(project.created_at) : undefined,
      changeFrequency: 'monthly',
      priority: 0.8,
    }));

  return [...staticRoutes, ...projectRoutes];
}
