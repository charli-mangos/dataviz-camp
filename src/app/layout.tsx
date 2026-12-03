import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Titulares (Diseño 2.6). El token de Tailwind es `--font-serif`, declarado en
 * `globals.css` igual que los de Geist: aquí se publica la variable de la
 * fuente y allí se expone el token, para no referenciarse a sí misma.
 */
const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "dataViz — Campus de visualización y análisis de datos",
  description:
    "El campus de visualización y análisis de datos: asignaturas, sesiones y progreso, pensado para tablet.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // El campus se usa sobre todo en tablet: permitimos zoom por accesibilidad.
  maximumScale: 5,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
