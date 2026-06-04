import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const siteUrl = "https://video-montage-seven.vercel.app";
const siteName = "Професійний відеомонтаж";
const siteTitle =
  "Професійний відеомонтаж для бізнесу, блогерів та брендів";
const siteDescription =
  "Преміальний відеомонтаж, постпродакшен, кольорокорекція, Reels, Shorts, YouTube та рекламні відео для клієнтів в Україні та за кордоном.";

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
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    "відеомонтаж",
    "монтаж відео",
    "професійний відеомонтаж",
    "відеомонтаж Україна",
    "відеомонтаж для бізнесу",
    "монтаж рекламних відео",
    "монтаж YouTube",
    "монтаж TikTok",
    "Reels",
    "Shorts",
    "постпродакшен",
    "кольорокорекція",
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  alternates: {
    canonical: "/",
    languages: {
      uk: "/",
      "x-default": "/",
    },
  },
  category: "video production",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName,
    images: [
      {
        url: "/hero-studio.png",
        width: 1882,
        height: 836,
        alt: "Кінематографічна студія постпродакшену",
      },
    ],
    type: "website",
    locale: "uk_UA",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/hero-studio.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "google71c2e1c269cfeb58",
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
