import Link from "next/link"
import { PostDate } from "@/components/post-date"
import { Section } from "@/components/section"
import type { Post } from "@/lib/posts"

export function LatestPosts({ posts }: { posts: Post[] }) {
  return (
    <Section id="blog" title="From the blog">
      <ul className="mt-8 grid gap-x-8 gap-y-2 md:grid-cols-3">
        {posts.map((post) => (
          <li key={post.slug} className="border-t-2 border-ink py-5">
            <p className="text-base text-muted">
              <PostDate date={post.date} />
            </p>
            <h3 className="mt-1 text-[1.375rem] leading-tight font-bold">
              <Link
                href={`/blog/${post.slug}/`}
                className="underline-offset-4 hover:underline"
              >
                {post.title}
              </Link>
            </h3>
            <p className="mt-2.5 text-muted">{post.description}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4">
        <Link
          href="/blog/"
          className="inline-flex min-h-11 items-center font-bold underline underline-offset-4"
        >
          All articles
        </Link>
      </p>
    </Section>
  )
}
