import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://abineshelangovan.dev'),
  title: 'Abinesh Elangovan | Shopify & Full-Stack Developer',
  description:
    'Personal portfolio of Abinesh Elangovan — Shopify & Full-Stack Developer specializing in Next.js, TypeScript, GraphQL, Prisma ORM, PostgreSQL, Python, and Networking.',
  keywords: [
    'Abinesh Elangovan',
    'Shopify Developer',
    'Full-Stack Developer',
    'Next.js',
    'TypeScript',
    'GraphQL',
    'Prisma ORM',
    'PostgreSQL',
    'Python',
    'Networking',
  ],
  authors: [{ name: 'Abinesh Elangovan' }],
  openGraph: {
    title: 'Abinesh Elangovan | Shopify & Full-Stack Developer',
    description:
      'Explore high-performance Shopify storefronts, full-stack Next.js applications, and proven engineering credentials.',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/images/abinesh-portrait.jpg',
        width: 960,
        height: 1200,
        alt: 'Abinesh Elangovan — Shopify & Full-Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abinesh Elangovan | Shopify & Full-Stack Developer',
    description:
      'Shopify & Full-Stack Developer portfolio showcasing Next.js, TypeScript, GraphQL, Prisma, PostgreSQL, and Python projects.',
    images: ['/images/abinesh-portrait.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#FBF9F5] text-[#1A1D23] selection:bg-champagne/30 selection:text-[#1A1D23]">
        {children}
      </body>
    </html>
  );
}
