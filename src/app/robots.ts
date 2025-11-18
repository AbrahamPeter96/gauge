import { MetadataRoute } from "next";

// Required for static export
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://gauge.to"; // Update with your actual domain

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/login/",
          "/_next/",
          "/admin/",
          "/*.json$",
          "/private/",
        ],
      },
      {
        userAgent: "GPTBot", // OpenAI's crawler
        disallow: "/",
      },
      {
        userAgent: "ChatGPT-User", // ChatGPT user agent
        disallow: "/",
      },
      {
        userAgent: "CCBot", // Common Crawl bot
        disallow: "/",
      },
      {
        userAgent: "anthropic-ai", // Claude crawler
        disallow: "/",
      },
      {
        userAgent: "Claude-Web", // Claude web browser
        disallow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
