import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "تجربة مداواة التفاعلية",
    short_name: "مداواة",
    description: "جولة تفاعلية في مستشفى ومجمع مداواة",
    start_url: "/",
    display: "standalone",
    background_color: "#F1F8F7",
    theme_color: "#0B6670",
    orientation: "landscape",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
