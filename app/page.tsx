import { Companies } from "@/components/companies"
import { Hero } from "@/components/hero"
import { Interests } from "@/components/interests"
import { LatestPosts } from "@/components/latest-posts"
import { Skills } from "@/components/skills"
import { Timeline } from "@/components/timeline"
import { getPosts } from "@/lib/posts"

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
