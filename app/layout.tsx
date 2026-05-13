import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { StickyBookingBar } from "@/components/layout/StickyBookingBar";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { JsonLd } from "@/components/seo/JsonLd";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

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
    default: "Clínica Premium Recoleta | Excelencia Médica en Buenos Aires",
    template: "%s | Clínica Premium Recoleta",
  },
  description:
    "Atención médica de excelencia en el corazón de Recoleta, Buenos Aires. Especialistas de primer nivel, tecnología alemana e israelí, y la discreción que usted merece. Solicite su turno hoy.",
  keywords: [
    "clínica médica Recoleta",
    "médico privado Buenos Aires",
    "excelencia médica CABA",
    "clínica premium Palermo",
    "OSDE 510 médico",
    "Galeno Oro especialista",
    "check-up ejecutivo Buenos Aires",
    "medicina privada Argentina",
    "cardiólogo Recoleta",
    "diagnóstico por imágenes premium",
  ],
  authors: [{ name: "Clínica Premium Recoleta" }],
  creator: "Clínica Premium Recoleta",
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Clínica Premium Recoleta",
    title: "Clínica Premium Recoleta | Excelencia Médica en Buenos Aires",
    description:
      "Atención médica de excelencia en Recoleta, Buenos Aires. Tecnología de vanguardia y especialistas de primer nivel.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es-AR"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable}`}
    >
      <body className="antialiased">
        <JsonLd />
        <Navbar />
        <main>{children}</main>
        <StickyBookingBar />
        <WhatsAppButton />
      </body>
    </html>
  );
}
