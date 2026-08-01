import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'Praveen Humnabade ⚡ | Software Engineer & CS Student',
  description:
    'Portfolio of Praveen Humnabade — Computer Science Engineering student specializing in AI & ML, Java, Python, web development, and data analytics. Open to internships and full-time opportunities.',
  keywords: [
    'Praveen Humnabade',
    'Software Engineer',
    'Computer Science',
    'AI ML',
    'Java Developer',
    'Python Developer',
    'Web Developer',
    'Portfolio',
    'Parul University',
  ],
  authors: [{ name: 'Praveen Humnabade' }],
  openGraph: {
    title: 'Praveen Humnabade ⚡ | Software Engineer & CS Student',
    description: 'Premium developer portfolio showcasing projects, skills, and coding achievements.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Praveen Humnabade ⚡ | Software Engineer',
    description: 'Premium developer portfolio showcasing projects, skills, and coding achievements.',
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon.ico' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-dark-900 text-slate-200 antialiased">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: 'rgba(10,15,30,0.95)',
              color: '#e2e8f0',
              border: '1px solid rgba(0,212,255,0.2)',
              backdropFilter: 'blur(20px)',
            },
          }}
        />
      </body>
    </html>
  );
}
