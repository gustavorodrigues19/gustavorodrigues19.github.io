import { Companies } from "@/components/companies"
import { Hero } from "@/components/hero"
import { Interests } from "@/components/interests"
import { LatestPosts } from "@/components/latest-posts"
import { Skills } from "@/components/skills"
import { Timeline } from "@/components/timeline"
import { pageMetadata } from "@/lib/metadata"
import { getPosts } from "@/lib/posts"

export const metadata = pageMetadata({
  title: "Gustavo Rodrigues, full stack developer in Lisbon",
  description:
    "Gustavo Rodrigues is a full stack developer and teacher from Brazil, living in Lisbon. He writes about software, AI, teaching and sport.",
  path: "/",
  image: "home",
})

export default async function HomePage() {
  const posts = await getPosts()

  return (
    <>
      <div className="bg-pitch text-white">
        <Hero />
      </div>
      <Companies />
      <Skills />
      <Timeline />
      <Interests />
      <LatestPosts posts={posts.slice(0, 3)} />
    </>
  )
}
