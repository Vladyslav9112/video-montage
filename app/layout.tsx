import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Професійний відеомонтаж для бізнесу, блогерів та брендів",
  description:
    "Преміальний відеомонтаж, постпродакшен, кольорокорекція, Reels, Shorts, YouTube та рекламні відео для клієнтів в Україні та за кордоном.",
  keywords: [
    "відеомонтаж",
    "монтаж відео",
    "монтаж YouTube",
    "Reels",
    "Shorts",
    "постпродакшен",
    "кольорокорекція",
  ],
  openGraph: {
    title: "Професійний відеомонтаж, який допомагає контенту виділятися",
    description:
      "Якісний відеоконтент для бізнесу, блогерів та особистих брендів: від монтажу до фінальної обробки.",
    type: "website",
    locale: "uk_UA",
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
    <html lang="uk" className={`${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
