import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/metadata"
import { getPosts } from "@/lib/posts"

export const dynamic = "force-static"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts()
  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/blog/` },
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}/`,
      lastModified: post.date,
    })),
  ]
}
