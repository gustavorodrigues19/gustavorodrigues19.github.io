import { readdir } from "node:fs/promises"
import path from "node:path"
import type { ComponentType } from "react"

type PostMetadata = {
  title: string
  description: string
  date: string
  tags: string[]
}

type PostModule = {
  default: ComponentType
  metadata?: PostMetadata
}

export type Post = PostMetadata & { slug: string }

export async function getSlugs(): Promise<string[]> {
  const files = await readdir(path.join(process.cwd(), "content/posts"))
  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""))
}

export async function getPost(slug: string) {
  const { default: Content, metadata }: PostModule = await import(
    `@/content/posts/${slug}.mdx`
  )
  if (!metadata?.title || !metadata.description) {
    throw new Error(`${slug}.mdx needs a title and a description`)
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(metadata.date)) {
    throw new Error(`${slug}.mdx needs a date like 2027-01-15`)
  }
  const post: Post = { ...metadata, slug }
  return { post, Content }
}

/** Every article, newest first. */
export async function getPosts(): Promise<Post[]> {
  const slugs = await getSlugs()
  const entries = await Promise.all(slugs.map(getPost))
  return entries
    .map((entry) => entry.post)
    .sort((a, b) => b.date.localeCompare(a.date))
}
