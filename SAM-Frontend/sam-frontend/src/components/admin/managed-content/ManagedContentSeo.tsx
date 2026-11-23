"use client";

import { useState } from "react";

import type { ManagedContentSeo as ManagedContentSeoValues } from "@/src/lib/api/managedContent";

interface ManagedContentSeoProps {
  values: ManagedContentSeoValues;
  onChange: <K extends keyof ManagedContentSeoValues>(
    field: K,
    value: ManagedContentSeoValues[K]
  ) => void;
}

export function ManagedContentSeo({
  values,
  onChange,
}: ManagedContentSeoProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const previewTitle =
    values.title?.trim() || "Your content title";

  const previewDescription =
    values.description?.trim() ||
    "Your content description will appear here. Search engines may generate their own snippet.";

  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <button
        type="button"
        onClick={() => setIsExpanded((current) => !current)}
        aria-expanded={isExpanded}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <div>
          <h3 className="font-semibold text-gray-900">
            Search Engine Optimization
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Customize how this content appears in search results.
            All fields are optional.
          </p>
        </div>

        <span className="text-sm font-medium text-blue-600">
          {isExpanded ? "Hide" : "Configure"}
        </span>
      </button>

      {isExpanded && (
        <div className="space-y-6 border-t border-gray-200 p-5">
          <div className="space-y-2">
            <label
              htmlFor="seo-title"
              className="block text-sm font-medium text-gray-700"
            >
              SEO Title
            </label>

            <input
              id="seo-title"
              type="text"
              maxLength={200}
              value={values.title ?? ""}
              onChange={(event) =>
                onChange("title", event.target.value)
              }
              placeholder="Enter a search engine title"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <p className="text-xs text-gray-500">
              {(values.title ?? "").length}/200 characters
            </p>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="seo-description"
              className="block text-sm font-medium text-gray-700"
            >
              SEO Description
            </label>

            <textarea
              id="seo-description"
              rows={3}
              maxLength={300}
              value={values.description ?? ""}
              onChange={(event) =>
                onChange("description", event.target.value)
              }
              placeholder="Write a brief description for search engines"
              className="w-full resize-y rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <p className="text-xs text-gray-500">
              {(values.description ?? "").length}/300 characters
            </p>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="seo-image"
              className="block text-sm font-medium text-gray-700"
            >
              SEO Image URL
            </label>

            <input
              id="seo-image"
              type="url"
              value={values.image ?? ""}
              onChange={(event) =>
                onChange("image", event.target.value)
              }
              placeholder="https://example.com/image.jpg"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <p className="text-xs text-gray-500">
              Used for social sharing previews and Open Graph metadata.
            </p>
          </div>

          <div className="space-y-3 rounded-lg bg-gray-50 p-4">
            <h4 className="text-sm font-semibold text-gray-700">
              Search Result Preview
            </h4>

            <div className="max-w-xl space-y-1">
              <p className="truncate text-sm text-green-700">
                second-advent-ministries.co.ke
              </p>

              <h5 className="line-clamp-2 text-xl text-blue-700">
                {previewTitle}
              </h5>

              <p className="line-clamp-3 text-sm leading-relaxed text-gray-600">
                {previewDescription}
              </p>
            </div>

            <p className="text-xs text-gray-500">
              This is an approximate preview. Search engines may
              display a different title or description.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}