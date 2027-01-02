import type { Metadata } from "next"
import Link from "next/link"
import { PostDate } from "@/components/post-date"
import { pageMetadata } from "@/lib/metadata"
import { getPost, getSlugs } from "@/lib/posts"

type PostPageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export async function generateStaticParams() {
  const slugs = await getSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const { post } = await getPost(slug)
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}/`,
    image: slug,
  })
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const { post, Content } = await getPost(slug)

  return (
    <article className="mx-auto max-w-[47.5rem] px-5 py-[clamp(3.25rem,7.2vw,6.5rem)]">
      <p className="text-muted">
        <PostDate date={post.date} />
      </p>
      <h1 className="mt-3 text-[clamp(2.125rem,5vw,3.25rem)] leading-[1.05] font-extrabold text-balance">
        {post.title}
      </h1>
      <p className="mt-5 text-[1.3125rem] leading-normal text-muted">
        {post.description}
      </p>
      <div className="article mt-10">
        <Content />
      </div>
      <p className="mt-12 border-t-2 border-rule pt-5">
        <Link
          href="/blog/"
          className="inline-flex min-h-11 items-center font-bold underline underline-offset-4"
        >
          All articles
        </Link>
      </p>
    </article>
  )
}
