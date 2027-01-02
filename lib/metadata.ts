import type { Metadata } from "next"
import { profile } from "@/content/profile"

export const siteUrl = "https://gustavorodrigues19.github.io"

type PageDetails = {
  title: string
  description: string
  /** Address on this site, starting and ending with a slash. */
  path: string
  /** Name of the share image, made in app/og. */
  image: string
}

export function pageMetadata(page: PageDetails): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: page.path,
      types: { "application/rss+xml": "/feed.xml" },
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: page.path,
      siteName: profile.name,
      images: [
        { url: `/og/${page.image}.png`, width: 1200, height: 630, alt: "" },
      ],
    },
    twitter: { card: "summary_large_image" },
  }
}
