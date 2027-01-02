import { profile } from "@/content/profile"
import { siteUrl } from "@/lib/metadata"
import { getPosts } from "@/lib/posts"

export const dynamic = "force-static"

function escapeXml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
}

export async function GET() {
  const posts = await getPosts()
  const items = posts.map((post) => {
    const url = `${siteUrl}/blog/${post.slug}/`
    return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeXml(post.description)}</description>
    </item>`
  })

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${profile.name}</title>
    <link>${siteUrl}/blog/</link>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Articles by ${profile.name}</description>
    <language>en</language>${items.join("")}
  </channel>
</rss>
`
  return new Response(feed, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  })
}
