import type { Metadata } from "next";

export const ogImages = [{ url: "/seo/og-image.png", width: 1200, height: 692 }];

/**
 * Title + description for a sub-page. Next replaces the layout's `openGraph`
 * instead of merging into it, so the share image has to be restated here.
 */
export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: { title, description, images: ogImages },
  };
}
