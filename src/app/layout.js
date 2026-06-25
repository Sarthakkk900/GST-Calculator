/**
 * layout.js
 * Root layout with SEO metadata, Google Fonts (Inter), and global styles.
 */

import { Inter } from 'next/font/google';
import '@/styles/App.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata = {
  title: 'GST Invoice Calculator — Generate Professional GST Invoices',
  description:
    'A modern, responsive GST Invoice Calculator that lets you generate professional invoices, add multiple products, auto-calculate GST, and print clean A4 invoices. Built with React & Next.js.',
  keywords: ['GST', 'Invoice', 'Calculator', 'Tax', 'India', 'React', 'Next.js'],
  authors: [{ name: 'Sarthak Jain' }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable} data-theme="light">
      <body>{children}</body>
    </html>
  );
}
