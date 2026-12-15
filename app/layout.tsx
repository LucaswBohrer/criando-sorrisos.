/**
 * Criando Sorrisos Clínica Odontológica — site conceito.
 * Autoria: Lucas Bohrer (2026). Esboço de prospecção;
 * uso comercial somente mediante contrato com o autor.
 */
import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import SurfaceFinish from "@/components/SurfaceFinish";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  authors: [{ name: "Lucas Bohrer" }],
  creator: "Lucas Bohrer",
  publisher: "Lucas Bohrer",
  other: {
    copyright:
      "© 2026 Lucas Bohrer — esboço conceito, uso comercial somente mediante contrato",
  },
  title: "Criando Sorrisos | Clínica Odontológica em Campo Bom/RS",
  description:
    "Implantes, Invisalign, laminados e reabilitação oral com fluxo digital em Campo Bom/RS. Nota 5,0 no Google, desde 2014, na Rua Osvaldo Cruz, 30, Bela Vista.",
  keywords: [
    "dentista Campo Bom",
    "implante Campo Bom",
    "Invisalign Campo Bom",
    "laminados Campo Bom",
    "Criando Sorrisos",
  ],
  openGraph: {
    title: "Criando Sorrisos Clínica Odontológica",
    description:
      "Saúde, função e estética planejadas com fluxo digital em Campo Bom/RS.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${plexMono.variable}`}>
      <body data-conceito="lucas-bohrer">
        {children}
        <SurfaceFinish />
      </body>
    </html>
  );
}
