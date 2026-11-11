import HomePageClient from '@/app/home-page-client';
import { getProfile, getEducation, getSkills, getProjects, getCertificates } from '@/lib/data-service';
import { initialProfile, initialEducation, initialSkills, initialProjects } from '@/lib/supabase/fallback-data';

// Tanpa ini, Next 16 me-prerender beranda statis saat build: data Supabase
// dibekukan menjadi snapshot waktu build dan perubahan di admin tidak pernah
// tampil sampai deploy ulang. Paksa render per-request; update instan saat
// halaman terbuka tetap ditangani Realtime di HomePageClient.
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [profile, educationList, skills, projects, certificates] = await Promise.all([
    getProfile().catch(() => initialProfile),
    getEducation().catch(() => initialEducation),
    getSkills().catch(() => initialSkills),
    getProjects().catch(() => initialProjects),
    getCertificates().catch(() => []),
  ]);

  return (
    <HomePageClient
      initialProfile={profile}
      initialEducation={educationList}
      initialSkills={skills}
      initialProjects={projects}
      initialCertificates={certificates}
    />
  );
}
