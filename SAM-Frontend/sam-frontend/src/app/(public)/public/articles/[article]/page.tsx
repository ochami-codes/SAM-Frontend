import { cache } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";

import Quote from "@/src/components/ui/Quote";
import ArticleLayout from "@/src/components/layouts/ArticleLayout";

import { getArticleBySlug } from "@/src/lib/content/getArticleBySlug";

import { resolveContentSeo } from "@/src/lib/seo/resolveContentSeo";
import { buildMetadata } from "@/src/lib/seo/buildMetadata";
import { seoDefaults } from "@/src/app/seo";

// Reuse the same content retrieval within a render request.
const getArticleCached = cache(getArticleBySlug);

type PageProps = {
  params: Promise<{
    article: string;
  }>;
};

// Generate SEO metadata.
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { article } = await params;

  const content = await getArticleCached(article);

  if (!content) {
    return {
      title: "Article Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const resolvedSeo = await resolveContentSeo(
    {
      section: "articles",
      slug: content.slug,
      title: content.title ?? article,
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
    `/public/articles/${content.slug}`
  );
}

// Render article.
export default async function ArticlePage({
  params,
}: PageProps) {
  const { article } = await params;

  const content = await getArticleCached(article);

  if (!content) {
    notFound();
  }

  return (
    <ArticleLayout
      title={content.title ?? ""}
      heroImage={content.heroImage ?? ""}
      category={content.category ?? undefined}
      theme="default"
      previous={null}
      next={null}
    >
      <MDXRemote
        source={content.source}
        components={{ Quote }}
      />
    </ArticleLayout>
  );
}