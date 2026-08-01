import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nama Kamu — Full-Stack Developer & UI Enthusiast",
  description:
    "Portfolio pribadi Nama Kamu — Full-Stack Developer yang berspesialisasi di Next.js, TypeScript, dan desain UI/UX modern. Lihat proyek, pengalaman, dan skill saya.",
  keywords: [
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "React",
    "UI/UX",
    "Portfolio",
    "Web Developer Indonesia",
  ],
  authors: [{ name: "Nama Kamu" }],
  creator: "Nama Kamu",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://namakamu.dev",
    title: "Nama Kamu — Full-Stack Developer",
    description:
      "Portfolio pribadi Nama Kamu — Full-Stack Developer yang berspesialisasi di Next.js, TypeScript, dan desain UI/UX modern.",
    siteName: "Nama Kamu Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nama Kamu — Full-Stack Developer",
    description:
      "Portfolio pribadi Nama Kamu — Full-Stack Developer yang berspesialisasi di Next.js, TypeScript, dan desain UI/UX modern.",
    creator: "@namakamu",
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
    <html lang="id" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
