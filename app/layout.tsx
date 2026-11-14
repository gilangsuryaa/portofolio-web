import type { Metadata } from 'next';
import './globals.css';
import { cookies } from 'next/headers';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { ThemeProvider } from '@/context/ThemeContext';
import { LanguageProvider } from '@/context/LanguageContext';
import { AuthProvider } from '@/context/AuthContext';
import LanguageWrapper from '@/components/LanguageWrapper';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

export const metadata: Metadata = {
  // Wajib agar URL relatif pada metadata (OG image, canonical) diubah menjadi
  // absolut memakai domain kanonik, bukan localhost saat build.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://gilangsuryaramadhan.my.id'
  ),
  title: 'Gilang Surya Ramadhan - Portfolio',
  description: 'Specialist Programmer & Software Engineering Student at SMK Telkom Purwokerto',
  icons: {
    icon: '/img/original/gw-logo.png',
  },
  verification: {
    google: 'tu4rYbo2yw5fEQnnF0_PwzC4YxsLAyPtuBCoSbIrNt0',
  },
};

// Dijalankan sinkron di <head>, sebelum body dilukis. Tanpa ini browser
// sempat menggambar tema terang lalu berganti gelap (flash of wrong theme).
// Skrip ini hanya berperan untuk kunjungan pertama yang belum punya cookie;
// setelahnya cookie membuat server sudah merender kelas yang benar.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';var d=document.documentElement;d.classList.toggle('dark',t==='dark');d.setAttribute('data-theme',t);d.classList.add('no-theme-transition');window.addEventListener('load',function(){d.classList.remove('no-theme-transition');});}catch(e){}})();`;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Tema dibaca di server agar HTML pertama sudah membawa kelas yang benar.
  // Cookie ditulis oleh ThemeContext setiap kali tema berubah.
  const cookieTheme = (await cookies()).get('theme')?.value;
  const initialTheme = cookieTheme === 'dark' ? 'dark' : cookieTheme === 'light' ? 'light' : null;

  return (
    <html
      lang="id"
      className={`${inter.variable} ${plusJakarta.variable}${initialTheme === 'dark' ? ' dark' : ''}`}
      data-theme={initialTheme ?? undefined}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-[var(--bento-bg)] text-[var(--bento-text)] font-sans antialiased selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-black">
        <ThemeProvider initialTheme={initialTheme}>
          <LanguageProvider>
            <AuthProvider>
              <LanguageWrapper>
                {children}
              </LanguageWrapper>
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
