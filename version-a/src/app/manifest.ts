import type { MetadataRoute } from "next";

import { SITE } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} — ${SITE.tagline}`,
    short_name: SITE.name,
    description: SITE.description,
    lang: "it",
    start_url: "/",
    display: "standalone",
    background_color: "#eff6ff",
    theme_color: "#1b4f8a",
    icons: [
      {
        src: "/app-icon.png",
        sizes: "300x300",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
