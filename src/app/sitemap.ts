import type { MetadataRoute } from "next";
import { allServicesData } from "@/data/indexServicesData";
import { getAllPosts } from "@/lib/post";

const siteUrl = "https://www.drainsolutionplus.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about-us",
    "/our-services",
    "/residential-drain-service",
    "/residential-sewer-service",
    "/commercial-drain-and-sewer",
    "/commercial-drain-service",
    "/commercial-sewer-service",
    "/successful-drain-sewer-projects-north-nj",
    "/contact",
    "/reviews",
    "/bergen-county-nj",
    "/essex-county-nj",
    "/hudson-county-nj",
    "/passaic-county-nj",
    "/blog",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((path, index) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: index === 0 ? "weekly" : "monthly",
    priority: index === 0 ? 1 : 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = allServicesData.map((service) => ({
    url: `${siteUrl}/our-services/${service.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogEntries: MetadataRoute.Sitemap = getAllPosts().map((post) => {
    const lastModified = Date.parse(post.date);

    return {
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: Number.isNaN(lastModified) ? new Date() : new Date(lastModified),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    };
  });

  return [...staticEntries, ...serviceEntries, ...blogEntries];
}
