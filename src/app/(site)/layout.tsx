import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import '../globals.css';
import { GSAPInit } from '@/components/GSAPInit';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { AppFooter } from '@/components/AppFooter';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#FAFAFE',
  colorScheme: 'light',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://mavix.lk'),
  title: 'Mavix | Marvelous Infinite Experience - Digital Marketing Agency Sri Lanka',
  description:
    "Mavix is Sri Lanka's digital marketing agency delivering AI-driven performance marketing, branding, SEO, and web development. Based in Sri Lanka. Marvelous Infinite Experience.",
  keywords: [
    'digital marketing Sri Lanka',
    'performance marketing',
    'SEO Sri Lanka',
    'branding',
    'AI marketing',
    'Mavix',
    'Colombo',
  ],
  openGraph: {
    title: 'Mavix | Marvelous Infinite Experience - Sri Lanka',
    description: "Sri Lanka's cutting-edge digital marketing agency. AI-driven strategies.",
    images: [{ url: '/images/logo.jpg', width: 321, height: 320, alt: 'Mavix Digital Marketing' }],
  },
  icons: {
    icon: [
      { url: '/favicon/favicon.ico' },
      { url: '/favicon/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: [{ url: '/favicon/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/favicon/site.webmanifest',
};

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FAFAFE] text-[#140A32] antialiased">
        <GSAPInit />
        <ScrollProgress />
        {children}
        <AppFooter />
      </body>
    </html>
  );
}
