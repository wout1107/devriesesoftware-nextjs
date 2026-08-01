import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        // /api/og genereert de OG-afbeeldingen; die moet crawlbaar blijven.
        allow: ["/", "/api/og"],
        disallow: ["/admin", "/admin/", "/api/"],
      },
    ],
    sitemap: "https://devriesesoftware.be/sitemap.xml",
    host: "https://devriesesoftware.be",
  };
}
