import "server-only";

export interface ContentSeoInput {
  section: string;
  slug: string;
  title: string;
  description?: string;
  heroImage?: string;
  source: "static" | "managed";
  seo?: {
    title?: string;
    description?: string;
    image?: string;
  };
}

export interface LocalSeoDefaults {
  siteName: string;
  siteUrl: string;
  defaultTitle: string;
  defaultDescription: string;
  defaultImage?: string;
  sections: Record<
    string,
    {
      titleTemplate: string;
      description: string;
      defaultImage?: string;
    }
  >;
}

export interface ResolvedSeo {
  title: string;
  description: string;
  image: string;
  siteName: string;
  siteUrl: string;
}

interface SeoApiResponse {
  success: boolean;
  data?: ResolvedSeo;
}

function applyTemplate(
  template: string,
  values: Record<string, string>
): string {
  return template.replace(
    /\{(\w+)\}/g,
    (_, key: string) => values[key] ?? ""
  );
}

function resolveLocalSeo(
  input: ContentSeoInput,
  defaults: LocalSeoDefaults
): ResolvedSeo {
  const sectionDefaults = defaults.sections[input.section];

  const title =
    input.seo?.title ||
    applyTemplate(
      sectionDefaults?.titleTemplate ||
        "{title} | {siteName}",
      {
        title: input.title,
        siteName: defaults.siteName,
      }
    );

  const description =
    input.seo?.description ||
    input.description ||
    sectionDefaults?.description ||
    defaults.defaultDescription;

  const image =
    input.seo?.image ||
    input.heroImage ||
    sectionDefaults?.defaultImage ||
    defaults.defaultImage ||
    "";

  return {
    title,
    description,
    image,
    siteName: defaults.siteName,
    siteUrl: defaults.siteUrl,
  };
}

export async function resolveContentSeo(
  input: ContentSeoInput,
  defaults: LocalSeoDefaults
): Promise<ResolvedSeo> {
  const fallback = resolveLocalSeo(input, defaults);

  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL ||
    "https://api.second-advent-ministries.co.ke";

  try {
    const response = await fetch(
      `${apiUrl}/api/public/seo/content`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(input),
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      }
    );

    if (!response.ok) {
      console.error(
        `SEO API returned status ${response.status}. Using local SEO defaults.`
      );

      return fallback;
    }

    const result =
      (await response.json()) as SeoApiResponse;

    if (
      !result.success ||
      !result.data ||
      typeof result.data.title !== "string" ||
      typeof result.data.description !== "string"
    ) {
      return fallback;
    }

    return result.data;
  } catch (error) {
    console.error(
      "SEO resolution failed. Using local SEO defaults:",
      error
    );

    return fallback;
  }
}