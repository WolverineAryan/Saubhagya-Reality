import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Swabhagya Reality | Premium Real Estate Developers in Nashik",
  description: "Swabhagya Reality is Nashik's leading real estate development firm, building premium residential landmarks, high-end corporate complexes, and commercial properties.",
  keywords: ["Swabhagya Reality", "Real Estate Nashik", "Builders in Nashik", "Luxury flats Nashik", "Commercial properties Nashik"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jakarta.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900 selection:bg-brand-accent selection:text-brand-primary">
        <Navbar />
        <main className="flex-1 flex flex-col w-full pt-0">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
