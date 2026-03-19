import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Buri Medical and Laboratory Supplies",
    template: "%s | Buri Medical Supplies",
  },
  description:
    "Modern ecommerce store for laboratory equipment, school stationery, and playfield & sports equipment in Kenya.",
  applicationName: "Buri Medical and Laboratory Supplies",
  metadataBase: new URL("https://burimedical.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_KE",
    siteName: "Buri Medical and Laboratory Supplies",
    title: "Buri Medical and Laboratory Supplies",
    description:
      "Shop laboratory equipment, school stationery, and sports equipment. Fast WhatsApp ordering across Kenya.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-KE">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-dvh bg-background font-sans text-foreground antialiased`}
      >
        <Navbar />
        <main className="min-h-[calc(100dvh-56px)]">{children}</main>
        <Footer />
        <Toaster richColors closeButton />
      </body>
    </html>
  );
}
