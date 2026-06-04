import { LandingPage } from "@/components/landing-page";

const siteUrl = "https://video-montage-seven.vercel.app";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#business`,
      name: "Професійний відеомонтаж",
      url: siteUrl,
      image: `${siteUrl}/hero-studio.png`,
      telephone: "+380684758443",
      areaServed: [
        {
          "@type": "Country",
          name: "Україна",
        },
        {
          "@type": "Place",
          name: "Онлайн по всьому світу",
        },
      ],
      availableLanguage: ["uk", "ru", "en"],
      priceRange: "$$",
      sameAs: ["https://t.me/KyivKstudio"],
      serviceType: [
        "Відеомонтаж",
        "Постпродакшен",
        "Монтаж YouTube відео",
        "Монтаж Reels та Shorts",
        "Кольорокорекція",
        "Обробка звуку",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Професійний відеомонтаж",
      inLanguage: "uk-UA",
      publisher: {
        "@id": `${siteUrl}/#business`,
      },
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: "Професійний відеомонтаж для бізнесу, блогерів та брендів",
      description:
        "Преміальний відеомонтаж, постпродакшен, кольорокорекція, Reels, Shorts, YouTube та рекламні відео для клієнтів в Україні та за кордоном.",
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      about: {
        "@id": `${siteUrl}/#business`,
      },
      inLanguage: "uk-UA",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${siteUrl}/hero-studio.png`,
        width: 1882,
        height: 836,
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Скільки часу займає монтаж?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Залежить від тривалості, складності та кількості матеріалів. Короткі ролики зазвичай займають від 1 до 3 днів, YouTube-випуски або рекламні відео погоджуються індивідуально.",
          },
        },
        {
          "@type": "Question",
          name: "Скільки правок входить у вартість?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "У стандартну роботу входить один або два раунди правок залежно від формату. Перед стартом фіксується обсяг, щоб процес був прозорим.",
          },
        },
        {
          "@type": "Question",
          name: "Чи працюєте з короткими відео для соцмереж?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Так. Монтую Reels, Shorts, TikTok-ролики, рекламні креативи та серії коротких відео з урахуванням темпу платформи.",
          },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LandingPage />
    </>
  );
}
