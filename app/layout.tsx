import type { Metadata } from "next";
import { Archivo, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import CookieBanner from "@/components/CookieBanner";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display-loaded",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body-loaded",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-loaded",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://servifosasnahuelbuta.cl"),
  title: "Servifosas Nahuelbuta | Limpieza de Fosas y Soluciones Sanitarias en Cañete",
  description:
    "Empresa de la Provincia de Arauco con más de 10 años de experiencia en limpieza de fosas sépticas, gestión de residuos y arriendo de baños químicos. Resolución Sanitaria vigente y contrato con ESSBIO.",
  keywords: [
    "limpieza de fosas Cañete",
    "extracción de fosas sépticas Arauco",
    "arriendo de baños químicos Cañete",
    "camión limpia fosas Biobío",
    "gestión de residuos sanitarios",
    "Servifosas Nahuelbuta",
  ],
  openGraph: {
    title: "Servifosas Nahuelbuta | Soluciones sanitarias eficientes y responsables",
    description:
      "Limpieza de fosas, gestión de residuos y arriendo de baños químicos en la Provincia de Arauco. Más de 10 años de experiencia, resolución sanitaria vigente.",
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
    <html lang="es-CL">
      <body
        className={`${archivo.variable} ${plexSans.variable} ${plexMono.variable} antialiased`}
        style={
          {
            "--font-display": "var(--font-display-loaded)",
            "--font-body": "var(--font-body-loaded)",
            "--font-mono": "var(--font-mono-loaded)",
          } as React.CSSProperties
        }
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Servifosas Nahuelbuta",
              "description": "Limpieza de fosas sépticas, arriendo de baños químicos y soluciones sanitarias en la Provincia de Arauco",
              "url": "https://servifosas-nahuelbuta.vercel.app",
              "telephone": ["+56993099113", "+56988965383", "+56984518395"],
              "email": "servifosas.nahuelbuta@gmail.com",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Cañete",
                "addressRegion": "Biobío",
                "addressCountry": "CL"
              },
              "areaServed": ["Cañete", "Contulmo", "Tirúa", "Lebu", "Los Álamos", "Arauco", "Curanilahue"],
              "serviceType": ["Limpieza de fosas sépticas", "Arriendo de baños químicos", "Gestión de residuos sanitarios"],
              "openingHours": "Mo-Sa 08:00-19:00"
            }),
          }}
        />
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
