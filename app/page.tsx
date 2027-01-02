import { Companies } from "@/components/companies"
import { Hero } from "@/components/hero"
import { Interests } from "@/components/interests"
import { Skills } from "@/components/skills"
import { Timeline } from "@/components/timeline"

export default function HomePage() {
  return (
    <>
      <div className="bg-pitch text-white">
        <Hero />
      </div>
      <Companies />
      <Skills />
      <Timeline />
      <Interests />
    </>
  )
}
