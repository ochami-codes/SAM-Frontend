import type { Metadata } from "next";

import type { ResolvedSeo } from "./resolveContentSeo";

export function buildMetadata(
  seo: ResolvedSeo,
  pathname: string
): Metadata {
  const siteUrl = seo.siteUrl.replace(/\/+$/, "");

  const canonicalUrl = new URL(
    pathname.replace(/^\/+/, ""),
    `${siteUrl}/`
  ).toString();

  const imageUrl = seo.image
    ? new URL(seo.image, `${siteUrl}/`).toString()
    : undefined;

  const images = imageUrl
    ? [{ url: imageUrl }]
    : undefined;

  return {
    metadataBase: new URL(`${siteUrl}/`),

    title: seo.title,

    description: seo.description,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      type: "article",
      title: seo.title,
      description: seo.description,
      siteName: seo.siteName,
      url: canonicalUrl,
      ...(images ? { images } : {}),
    },

    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title: seo.title,
      description: seo.description,
      ...(images ? { images } : {}),
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}