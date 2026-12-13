import type { MetadataRoute } from "next";

// Generates /robots.txt automatically — no static file needed.
// Allows all crawlers on public pages, blocks admin routes entirely.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/api/",
        ],
      },
    ],
    sitemap: "https://astrotarot.in/sitemap.xml",
    host: "https://astrotarot.in",
  };
}