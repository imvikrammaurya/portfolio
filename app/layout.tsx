import type { Metadata } from 'next';
import { Syne, DM_Sans } from 'next/font/google';
import './globals.css';
import CustomCursor from '@/components/ui/CustomCursor';
import Preloader from '@/components/ui/Preloader';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const syne = Syne({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700', '800'], 
  variable: '--font-syne' 
});

const dmSans = DM_Sans({ 
  subsets: ['latin'], 
  weight: ['300', '400', '500'], 
  variable: '--font-dm' 
});

export const metadata: Metadata = {
  title: 'Vikram Maurya — Full Stack & AI Engineer',
  description: 'MERN + Next.js developer building scalable web apps and intelligent AI-powered systems. Available for freelance and full-time opportunities.',
  keywords: ['Full Stack Developer', 'Next.js', 'React', 'MERN', 'AI Engineer', 'Freelance Developer India'],
  authors: [{ name: 'Vikram Maurya' }],
  creator: 'Vikram Maurya',
  openGraph: {
    title: 'Vikram Maurya — Full Stack & AI Engineer',
    description: 'Building scalable web applications and intelligent AI-powered systems.',
    url: 'https://vikrammaurya.vercel.app',
    siteName: 'Vikram Maurya Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vikram Maurya — Full Stack & AI Engineer',
    creator: '@imvikrammaurya',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} scroll-smooth`}>
      <body className="bg-bg-primary text-text-primary selection:bg-accent-cyan/30 selection:text-white" suppressHydrationWarning>
        <Preloader />
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
