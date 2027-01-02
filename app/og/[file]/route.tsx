import { ImageResponse } from "next/og"
import { profile } from "@/content/profile"
import { getPosts } from "@/lib/posts"

type RouteProps = {
  params: Promise<{ file: string }>
}

export const dynamic = "force-static"
export const dynamicParams = false

async function getImages() {
  const posts = await getPosts()
  return [
    { file: "home.png", title: profile.role },
    { file: "blog.png", title: "Blog" },
    ...posts.map((post) => ({ file: `${post.slug}.png`, title: post.title })),
  ]
}

export async function generateStaticParams() {
  const images = await getImages()
  return images.map(({ file }) => ({ file }))
}

/** The picture shown when a page is shared: the title over a football pitch. */
export async function GET(_request: Request, { params }: RouteProps) {
  const { file } = await params
  const images = await getImages()
  const image = images.find((candidate) => candidate.file === file)
  if (!image) {
    return new Response("Not found", { status: 404 })
  }

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 72,
        backgroundColor: "#12402f",
        color: "#ffffff",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 960,
          width: 4,
          height: 630,
          backgroundColor: "#5b9179",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 135,
          left: 782,
          width: 360,
          height: 360,
          border: "4px solid #5b9179",
          borderRadius: 180,
          backgroundColor: "#12402f",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 245,
          left: 892,
          width: 140,
          height: 140,
          borderRadius: 70,
          backgroundColor: "#dcf04a",
        }}
      />
      <div style={{ display: "flex", fontSize: 36 }}>{profile.name}</div>
      <div
        style={{
          display: "flex",
          width: 680,
          fontSize: 68,
          lineHeight: 1.1,
          color: "#dcf04a",
        }}
      >
        {image.title}
      </div>
    </div>,
    { width: 1200, height: 630 },
  )
}
