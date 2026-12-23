import type { MetadataRoute } from "next";

const BASE_URL = "https://mithratechnet.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/about",
    "/industries",
    "/procurement",
    "/support",
    "/clients",
    "/contact",
    "/services",

    // Service pages
    "/services/infrastructure-consulting",
    "/services/network-consulting-architecture",
    "/services/network-design-implementation",
    "/services/sd-wan-solutions",
    "/services/cloud-hybrid-networking",
    "/services/network-security",
    "/services/routing-switching",
    "/services/wireless-wifi-solutions",
    "/services/data-center-networking",
    "/services/network-monitoring-optimization",
    "/services/managed-it-network-support",
  ];

  return pages.map((page) => ({
    url: `${BASE_URL}${page}`,
    changeFrequency: page === "" ? "weekly" : "monthly",
    priority:
      page === ""
        ? 1
        : page.startsWith("/services/")
          ? 0.8
          : 0.7,
  }));
}