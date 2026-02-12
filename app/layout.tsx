import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import {
  GoogleTagManager,
  GoogleTagManagerNoscript,
} from "@/components/analytics/GoogleTagManager";
import "./globals.css";

const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://meditacaoeatencaoplena.com.br"),
  title: "Meditação e Atenção Plena | Curso Online com Nelson Kenzo Tamashiro",
  description:
    "Aprenda meditação mindfulness e transforme sua vida. Curso completo com 7 módulos, meditações guiadas e acesso vitalício. Reduza estresse, ansiedade e encontre paz interior.",
  keywords: [
    "meditação",
    "mindfulness",
    "atenção plena",
    "curso meditação online",
    "reduzir estresse",
    "reduzir ansiedade",
    "paz interior",
    "meditação guiada",
    "Nelson Kenzo Tamashiro",
  ],
  openGraph: {
    title: "Meditação e Atenção Plena | Curso Online",
    description:
      "Descubra como a meditação mindfulness pode transformar sua vida. Curso completo com garantia de 7 dias.",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Meditação e Atenção Plena - Curso Online",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Meditação e Atenção Plena | Curso Online",
    description:
      "Aprenda meditação mindfulness e transforme sua vida. Curso completo com acesso vitalício.",
    images: ["/images/og-image.jpg"],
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
    <html lang="pt-BR">
      {gtmId && <GoogleTagManager gtmId={gtmId} />}
      <body
        className={`${playfair.variable} ${dmSans.variable} antialiased`}
      >
        {gtmId && <GoogleTagManagerNoscript gtmId={gtmId} />}
        {children}
      </body>
    </html>
  );
}
