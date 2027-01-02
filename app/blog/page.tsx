import Link from "next/link"
import { PostDate } from "@/components/post-date"
import { pageMetadata } from "@/lib/metadata"
import { getPosts } from "@/lib/posts"

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Articles by Gustavo Rodrigues about software, AI, teaching and sport.",
  path: "/blog/",
  image: "blog",
})

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <div className="gutter py-[clamp(3.25rem,7.2vw,6.5rem)]">
      <h1 className="text-[clamp(2.75rem,5vw,4rem)] leading-none font-extrabold">
        Blog
      </h1>
      <ul className="mt-10">
        {posts.map((post) => (
          <li
            key={post.slug}
            className="grid gap-x-10 gap-y-1 border-t-2 border-rule py-6 md:grid-cols-[10.625rem_1fr]"
          >
            <p className="text-muted">
              <PostDate date={post.date} />
            </p>
            <div>
              <h2 className="text-2xl leading-tight font-bold">
                <Link
                  href={`/blog/${post.slug}/`}
                  className="underline-offset-4 hover:underline"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 max-w-[47.5rem] text-muted">
                {post.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
