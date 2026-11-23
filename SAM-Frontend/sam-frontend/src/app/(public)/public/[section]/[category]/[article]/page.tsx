import { cache } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";

import StudyLayout from "@/src/components/layouts/StudyLayout";
import Quote from "@/src/components/ui/Quote";
import PrayerRequestForm from "@/src/components/forms/PrayerRequestForm";

import type { ManagedContentSection } from "@/src/lib/api/managedContent";
import { getArticle } from "@/src/lib/content/getArticle";
import { getArticleNavigation } from "@/src/lib/content/getArticleNavigation";

import { resolveContentSeo } from "@/src/lib/seo/resolveContentSeo";
import { buildMetadata } from "@/src/lib/seo/buildMetadata";

// Adjust this import to your actual configuration location.
import { seoDefaults } from "@/src/app/seo";

type StudyTheme = "bible" | "health" | "family";

const sectionThemes: Record<string, StudyTheme> = {
  "bible-study": "bible",
  health: "health",
  family: "family",
};

type PageProps = {
  params: Promise<{
    section: string;
    category: string;
    article: string;
  }>;
};

// Reuse content retrieval between metadata generation and page rendering.
const getArticleCached = cache(getArticle);

// Generate SEO metadata.
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const {
    section,
    category,
    article,
  } = await params;

  const normalizedSection = section.trim().toLowerCase();
  const normalizedCategory = category.trim().toLowerCase();
  const normalizedArticle = article.trim().toLowerCase();

  const content = await getArticleCached(
    normalizedSection as ManagedContentSection,
    normalizedCategory,
    normalizedArticle
  );

  if (!content) {
    return {
      title: "Content Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const resolvedSeo = await resolveContentSeo(
    {
      section: normalizedSection,
      slug: content.slug,
      title: content.title ?? normalizedArticle,
      source: content.origin,

      ...(content.description
        ? { description: content.description }
        : {}),

      ...(content.heroImage
        ? { heroImage: content.heroImage }
        : {}),

      ...(content.seo
        ? { seo: content.seo }
        : {}),
    },
    seoDefaults
  );

  return buildMetadata(
    resolvedSeo,
    `/public/${normalizedSection}/${normalizedCategory}/${content.slug}`
  );
}

// Render content.
export default async function ArticlePage({
  params,
}: PageProps) {
  const {
    section,
    category,
    article,
  } = await params;

  const normalizedSection = section.trim().toLowerCase();
  const normalizedCategory = category.trim().toLowerCase();
  const normalizedArticle = article.trim().toLowerCase();

  const theme = sectionThemes[normalizedSection] ?? "bible";

  const content = await getArticleCached(
    normalizedSection as ManagedContentSection,
    normalizedCategory,
    normalizedArticle
  );

  if (!content) {
    notFound();
  }

  const navigation = await getArticleNavigation(
    normalizedSection,
    normalizedCategory,
    normalizedArticle
  );

  return (
    <StudyLayout
      title={content.title ?? ""}
      heroImage={content.heroImage ?? ""}
      theme={theme}
      previous={navigation.previous}
      next={navigation.next}
    >
      <MDXRemote
        source={content.source}
        components={{
          Quote,
          PrayerRequestForm,
        }}
      />
    </StudyLayout>
  );
}