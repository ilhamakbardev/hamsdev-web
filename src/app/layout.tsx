import type { Metadata } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEURAL_OS | PERSONAL_NARRATIVE_v2.0",
  description: "Evolving from a seasoned Fullstack Developer to a specialized AI Engineer. Evolving neural interfaces at the intersection of logical inference and creative UI engineering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
      style={{ scrollBehavior: 'smooth' }}
      data-scroll-behavior="smooth"
    >
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col font-body-base text-on-surface bg-[#0A0A14] selection:bg-primary-container/30 selection:text-primary-container">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

