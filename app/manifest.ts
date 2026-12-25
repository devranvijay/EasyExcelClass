import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EasyExcelClass",
    short_name: "EasyExcel",
    description: "Practical Excel lessons, practice sheets and interview prep.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#107c41",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
