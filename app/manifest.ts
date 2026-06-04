import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Професійний відеомонтаж",
    short_name: "Відеомонтаж",
    description:
      "Відеомонтаж, постпродакшен, Reels, Shorts, YouTube та рекламні відео.",
    start_url: "/",
    display: "standalone",
    background_color: "#111111",
    theme_color: "#d6c4a8",
    lang: "uk",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
