import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Praveen Humnabade | CS Engineer & AI/ML Developer",
  description:
    "Portfolio of Praveen Humnabade — Computer Science Engineering student specializing in AI & ML at Parul University. Skilled in Java, Python, Flask, ML, and full-stack development. Actively seeking software engineering opportunities.",
  keywords: [
    "Praveen Humnabade",
    "Computer Science Engineer",
    "AI ML Developer",
    "Python Developer",
    "Java Developer",
    "Portfolio",
    "Parul University",
    "Software Engineer",
    "Full Stack Developer",
    "Machine Learning",
  ],
  authors: [{ name: "Praveen Humnabade" }],
  creator: "Praveen Humnabade",
  openGraph: {
    title: "Praveen Humnabade | CS Engineer & AI/ML Developer",
    description:
      "Portfolio of Praveen Humnabade — CS Engineering student specializing in AI & ML, with expertise in Python, Java, Flask, and full-stack development.",
    type: "website",
    locale: "en_US",
    siteName: "Praveen Humnabade Portfolio",
  },
  twitter: {
  card: "summary_large_image",
  title: "Praveen Humnabade | CS Engineer & AI/ML Developer",
  description:
    "Portfolio of Praveen Humnabade — CS Engineering student with expertise in Python, Java, Flask, and ML.",
},

verification: {
  google: "WtOOmCwdLCqCfa21T4PuoUFS6kO6bVsQG_BMYqhfOW4",
},


  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased bg-bg-primary text-slate-200`}
      >
        {children}
      </body>
    </html>
  );
}
