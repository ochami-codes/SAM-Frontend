"use client";

import { useEffect, useState } from "react";

import { DEFAULT_CONTENT_METADATA } from "@/src/config/contentMetadata";
import { useAdminContentMetadata } from "@/src/hooks/content/useAdminContentMetadata";
import { ManagedContentSeo } from "./ManagedContentSeo";
import type {
  ManagedContent,
  ManagedContentSection,
  ManagedContentStatus,
  ManagedContentSeo as ManagedContentSeoData,
} from "@/src/lib/api/managedContent";

import {
  ManagedContentMetadata,
  type ManagedContentMetadataValues,
} from "./ManagedContentMetadata";

import { ManagedContentEditor } from "./ManagedContentEditor";
import { ManagedContentFormActions } from "./ManagedContentFormActions";
import { ManagedContentMdxPreview } from "./ManagedContentMdxPreview";

export interface ManagedContentFormData {
  title: string;
  slug: string;
  section: ManagedContentSection;
  category?: string;
  description?: string;
  content: string;
  heroImage?: string;
  order?: number;
  status?: ManagedContentStatus;
  seo?: ManagedContentSeoData;
}

interface ManagedContentFormProps {
  mode: "create" | "edit";
  initialData?: ManagedContent;
  isSubmitting: boolean;
  onSubmit: (data: ManagedContentFormData) => void;
  onCancel: () => void;
}

function createInitialValues(
  data?: ManagedContent
): ManagedContentMetadataValues {
  return {
    title: data?.title ?? "",
    slug: data?.slug ?? "",
    section: data?.section ?? "articles",
    category: data?.category ?? "",
    description: data?.description ?? "",
    heroImage: data?.heroImage ?? "",
    order: data?.order,
    status: data?.status ?? "draft",
  };
}

export function ManagedContentForm({
  mode,
  initialData,
  isSubmitting,
  onSubmit,
  onCancel,
}: ManagedContentFormProps) {
  const {
    data: sections = DEFAULT_CONTENT_METADATA,
  } = useAdminContentMetadata();

  const [metadata, setMetadata] =
    useState<ManagedContentMetadataValues>(
      () => createInitialValues(initialData)
    );

  const [content, setContent] = useState(
    initialData?.content ?? ""
  );
  const [seo, setSeo] = useState<ManagedContentSeoData>(
  () => initialData?.seo ?? {}
);

  useEffect(() => {
    if (!initialData) return;

    setMetadata(createInitialValues(initialData));
    setContent(initialData.content);
    setSeo(initialData.seo ?? {});
  }, [initialData]);

  function handleMetadataChange<
    K extends keyof ManagedContentMetadataValues
  >(
    field: K,
    value: ManagedContentMetadataValues[K]
  ) {
    setMetadata((current) => ({
      ...current,
      [field]: value,
    }));
  }

function handleSeoChange<
  K extends keyof ManagedContentSeoData
>(
  field: K,
  value: ManagedContentSeoData[K]
) {
  setSeo((current) => ({
    ...current,
    [field]: value,
  }));
}

  function handleSubmit(
    event: React.SubmitEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const category = metadata.category.trim();
    const description = metadata.description.trim();
    const seoTitle = seo.title?.trim();
const seoDescription = seo.description?.trim();
const seoImage = seo.image?.trim();

const seoData: ManagedContentSeoData = {
  ...(seoTitle && { title: seoTitle }),
  ...(seoDescription && { description: seoDescription }),
  ...(seoImage && { image: seoImage }),
};

    onSubmit({
      title: metadata.title.trim(),
      slug: metadata.slug.trim().toLowerCase(),
      section: metadata.section,

      ...(metadata.section !== "articles" &&
        category && {
          category: category.toLowerCase(),
        }),

      ...(metadata.section === "articles" &&
        description && {
          description,
        }),

      content,

      ...(metadata.heroImage.trim() && {
        heroImage: metadata.heroImage.trim(),
      }),

      ...(metadata.order !== undefined && {
        order: metadata.order,
      }),

      ...(mode === "create" && {
        status: metadata.status,
      }),...(Object.keys(seoData).length > 0 && {
  seo: seoData,
}),

    });
  }

  const preview = (
    <ManagedContentMdxPreview
      title={metadata.title}
      heroImage={metadata.heroImage}
      section={metadata.section}
      category={metadata.category}
      content={content}
    />
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <ManagedContentMetadata
        values={metadata}
        mode={mode}
        sections={sections}
        onChange={handleMetadataChange}
      />
     
     <ManagedContentSeo
  values={seo}
  onChange={handleSeoChange}
/>
      <ManagedContentEditor
        value={content}
        onChange={setContent}
        preview={preview}
      />

      <ManagedContentFormActions
        mode={mode}
        isSubmitting={isSubmitting}
        onCancel={onCancel}
      />
    </form>
  );
}
