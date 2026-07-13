import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["500", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Wilmer Andrade — Diseñador Gráfico & Desarrollador Web",
  description: "Portafolio de Wilmer Andrade. Diseñador gráfico y desarrollador web en Santiago, Chile. Especialista en UI/UX, desarrollo frontend y campañas digitales.",
  keywords: [
    "diseñador gráfico Chile",
    "desarrollador web Santiago",
    "diseñador UI/UX Chile",
    "desarrollador frontend freelance Chile",
    "FuTek Studio",
    "Wilmer Andrade",
  ],
  openGraph: {
    title: "Wilmer Andrade — Diseño & Desarrollo",
    description: "Diseñador gráfico y desarrollador web. Santiago, Chile.",
    url: "https://wilmerandrade.dev",
    siteName: "Wilmer Andrade",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} font-inter antialiased bg-[#030712] text-white`}
      >
        {children}
      </body>
    </html>
  );
}
