import type { MetadataRoute } from "next";

import type { ManagedContentSection } from "@/src/lib/api/managedContent";
import { getPublicContentMetadata } from "@/src/lib/content/getPublicContentMetadata";
import { getPublicContentList } from "@/src/lib/content/getPublicContentList";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://second-advent-ministries.co.ke";

const STATIC_ROUTES = [
  "/",
  "/public/about",
  "/public/contacts",
  "/public/health/health-checker",
  "/public/health/health-checker/blood-pressure",
  "/public/health/health-checker/blood-sugar",
];

function createUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];
  const addedUrls = new Set<string>();

  function addEntry(entry: MetadataRoute.Sitemap[number]) {
    if (addedUrls.has(entry.url)) {
      return;
    }

    addedUrls.add(entry.url);
    entries.push(entry);
  }

  // Add known static public pages.
  for (const route of STATIC_ROUTES) {
    addEntry({
      url: createUrl(route),
    });
  }

  // Discover sections and categories.
  const sections = await getPublicContentMetadata();

  for (const section of sections) {
    const sectionSlug = section.slug;

    let sectionContent;

    try {
      sectionContent = await getPublicContentList({
        section: sectionSlug as ManagedContentSection,
      });
    } catch (error) {
      console.error(
        `Failed to retrieve sitemap content for ${sectionSlug}.`,
        error
      );

      continue;
    }

    if (sectionContent.length === 0) {
      continue;
    }

    // Add the section landing page.
    addEntry({
      url: createUrl(`/public/${sectionSlug}`),
    });

    // Add individual published content pages.
    for (const content of sectionContent) {
      let contentPath: string | null = null;

      if (sectionSlug === "articles") {
        contentPath = `/public/articles/${content.slug}`;
      } else if (content.category) {
        contentPath = `/public/${sectionSlug}/${content.category}/${content.slug}`;
      }

      if (!contentPath) {
        continue;
      }

      addEntry({
        url: createUrl(contentPath),
        ...(content.lastModified
          ? { lastModified: content.lastModified }
          : {}),
      });
    }

    // Add category landing pages containing published content.
    for (const category of section.categories) {
      let categoryContent;

      try {
        categoryContent = await getPublicContentList({
          section: sectionSlug as ManagedContentSection,
          category: category.slug,
        });
      } catch (error) {
        console.error(
          `Failed to retrieve sitemap content for ${sectionSlug}/${category.slug}.`,
          error
        );

        continue;
      }

      if (categoryContent.length === 0) {
        continue;
      }

      addEntry({
        url: createUrl(
          `/public/${sectionSlug}/${category.slug}`
        ),
      });
    }
  }

  return entries;
}