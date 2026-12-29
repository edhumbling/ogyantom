import type { Metadata } from "next";
import { urlFor } from "./image";
import type { SanityImage } from "./types";

type ContentMetadataOptions = {
  title: string;
  description?: string;
  image?: SanityImage;
  imageAlt?: string;
  path: string;
  type?: "article" | "website";
};

const fallbackImage = {
  url: "/brand/fire-remnant-clan-logo.png",
  width: 1039,
  height: 719,
  alt: "Fire Remnant Clan logo",
};

export function getContentOpenGraphImage(image?: SanityImage, altFallback?: string) {
  const imageUrl = image ? urlFor(image)?.width(1200).height(630).fit("crop").url() : null;

  if (!imageUrl) {
    return fallbackImage;
  }

  return {
    url: imageUrl,
    width: 1200,
    height: 630,
    alt: image?.alt || altFallback || "Fire Remnant Clan",
  };
}

export function buildContentMetadata({
  title,
  description,
  image,
  imageAlt,
  path,
  type = "article",
}: ContentMetadataOptions): Metadata {
  const openGraphImage = getContentOpenGraphImage(image, imageAlt || title);

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      type,
      url: path,
      images: [openGraphImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [openGraphImage.url],
    },
  };
}
